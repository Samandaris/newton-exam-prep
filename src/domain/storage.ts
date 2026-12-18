import type { Attempt, Language, PersistedState, Subject, Theme } from './types'
import { trackAttemptCompleted } from '../analytics'

export const STORAGE_KEY = 'exam-prep:state:v1'
export const CHEMISTRY_STORAGE_KEY = 'exam-prep:chemistry:state:v1'
export const GEODESY_STORAGE_KEY = 'exam-prep:geodesy:state:v1'
export const LANGUAGE_STORAGE_KEY = 'exam-prep:language:v1'

export function getStorageKeyForSubject(subject: Subject = 'math'): string {
  if (subject === 'chemistry') return CHEMISTRY_STORAGE_KEY
  if (subject === 'geodesy') return GEODESY_STORAGE_KEY
  return STORAGE_KEY
}

export function createEmptyState(): PersistedState {
  return { version: 1, theme: 'light', activeAttempt: null, history: [] }
}

function isAttempt(value: unknown, subject: Subject = 'math'): value is Attempt {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const attempt = value as Partial<Attempt>
  if (typeof attempt.id !== 'string' || !attempt.id
    || !['exam', 'trainer', 'topic', 'retry'].includes(attempt.mode ?? '')
    || !['active', 'completed'].includes(attempt.status ?? '')
    || typeof attempt.title !== 'string'
    || (attempt.subject !== undefined && attempt.subject !== subject)
    || !(attempt.topic === null || typeof attempt.topic === 'string')
    || !Array.isArray(attempt.questionIds)
    || attempt.questionIds.length === 0
    || !attempt.questionIds.every((id) => typeof id === 'string' && id.length > 0)
    || new Set(attempt.questionIds).size !== attempt.questionIds.length
    || !Number.isInteger(attempt.currentIndex)
    || (attempt.currentIndex ?? -1) < 0
    || (attempt.currentIndex ?? -1) >= attempt.questionIds.length
    || !Number.isFinite(attempt.startedAt)
    || !(attempt.endsAt === null || (typeof attempt.endsAt === 'number' && Number.isFinite(attempt.endsAt)))
    || !(attempt.finishedAt === null || (typeof attempt.finishedAt === 'number' && Number.isFinite(attempt.finishedAt)))
    || !Array.isArray(attempt.hintsUsed)
    || !attempt.hintsUsed.every((id) => typeof id === 'string' && attempt.questionIds!.includes(id))
    || typeof attempt.answers !== 'object' || attempt.answers === null || Array.isArray(attempt.answers)
    || typeof attempt.optionOrders !== 'object' || attempt.optionOrders === null || Array.isArray(attempt.optionOrders)) return false

  return attempt.questionIds.every((id) => {
    const order = attempt.optionOrders![id]
    const answer = attempt.answers![id]
    return Array.isArray(order)
      && (order.length === 3 || order.length === 4)
      && order.every((index) => Number.isInteger(index) && index >= 0 && index < order.length)
      && new Set(order).size === order.length
      && (answer === null || (Number.isInteger(answer) && answer! >= 0 && answer! < order.length))
  })
}

function stateForSubject(storage: Storage, subject: Subject): PersistedState {
  const state = createEmptyState()
  return subject === 'math' ? state : { ...state, theme: loadState(storage, 'math').theme }
}

function withSubject(attempt: Attempt, subject: Subject): Attempt {
  return { ...attempt, subject: attempt.subject ?? subject }
}

export function loadState(storage: Storage, subject: Subject = 'math'): PersistedState {
  try {
    const raw = storage.getItem(getStorageKeyForSubject(subject))
    if (!raw) return stateForSubject(storage, subject)
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return stateForSubject(storage, subject)
    const value = parsed as Partial<PersistedState>
    if (value.version !== 1) return stateForSubject(storage, subject)

    return {
      version: 1,
      theme: subject === 'math' ? value.theme === 'dark' ? 'dark' : 'light' : loadState(storage, 'math').theme,
      activeAttempt: isAttempt(value.activeAttempt, subject) && value.activeAttempt.status === 'active'
        ? withSubject(value.activeAttempt, subject)
        : null,
      history: Array.isArray(value.history)
        ? value.history.filter((item) => isAttempt(item, subject) && item.status === 'completed').map((item) => withSubject(item, subject))
        : [],
    }
  } catch {
    return stateForSubject(storage, subject)
  }
}

export function saveState(storage: Storage, state: PersistedState, subject: Subject = 'math'): boolean {
  try {
    const theme = subject === 'math' ? state.theme : loadState(storage, 'math').theme
    const value = {
      ...state,
      theme,
      activeAttempt: state.activeAttempt ? withSubject(state.activeAttempt, subject) : null,
      history: state.history.map((attempt) => withSubject(attempt, subject)),
    }
    storage.setItem(getStorageKeyForSubject(subject), JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function saveActiveAttempt(storage: Storage, attempt: Attempt, subject: Subject = attempt.subject ?? 'math'): boolean {
  if (attempt.subject && attempt.subject !== subject) return false
  const state = loadState(storage, subject)
  if (attempt.status !== 'active' || (state.activeAttempt && state.activeAttempt.id !== attempt.id)) return false
  return saveState(storage, { ...state, activeAttempt: withSubject(attempt, subject) }, subject)
}

export function updateActiveAttempt(storage: Storage, attemptId: string, update: (latest: Attempt) => Attempt, subject: Subject = 'math'): { attempt: Attempt; saved: boolean } | null {
  const state = loadState(storage, subject)
  const active = state.activeAttempt
  if (!active || active.id !== attemptId || active.status !== 'active') return null
  const nextAttempt = update(active)
  if (nextAttempt.id !== attemptId || nextAttempt.status !== 'active') return null
  return { attempt: nextAttempt, saved: saveState(storage, { ...state, activeAttempt: nextAttempt }, subject) }
}

export function loadActiveAttempt(storage: Storage, subject: Subject = 'math'): Attempt | null {
  return loadState(storage, subject).activeAttempt
}

export function clearActiveAttempt(storage: Storage, attemptId: string, subject: Subject = 'math'): boolean {
  const state = loadState(storage, subject)
  if (state.activeAttempt?.id !== attemptId) return true
  return saveState(storage, { ...state, activeAttempt: null }, subject)
}

export function saveTheme(storage: Storage, theme: Theme): boolean {
  const state = loadState(storage)
  return saveState(storage, { ...state, theme })
}

export function loadLanguage(storage: Storage): Language {
  try {
    return storage.getItem(LANGUAGE_STORAGE_KEY) === 'kz' ? 'kz' : 'ru'
  } catch {
    return 'ru'
  }
}

export function saveLanguage(storage: Storage, language: Language): boolean {
  try {
    storage.setItem(LANGUAGE_STORAGE_KEY, language)
    return true
  } catch {
    return false
  }
}

export function completeAttempt(storage: Storage, attempt: Attempt, subject: Subject = attempt.subject ?? 'math'): PersistedState {
  const state = loadState(storage, subject)
  const alreadySaved = state.history.some((item) => item.id === attempt.id)
  if (alreadySaved || (state.activeAttempt && state.activeAttempt.id !== attempt.id)) return state
  const completed = state.activeAttempt?.id === attempt.id
    ? { ...state.activeAttempt, status: 'completed' as const, finishedAt: attempt.finishedAt }
    : { ...attempt, status: 'completed' as const }
  const history = [completed, ...state.history]
  const activeAttempt = null
  const next = { ...state, activeAttempt, history }
  if (!saveState(storage, next, subject)) return state
  trackAttemptCompleted(completed)
  return next
}
