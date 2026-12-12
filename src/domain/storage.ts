import type { Attempt, PersistedState, Theme } from './types'

export const STORAGE_KEY = 'exam-prep:state:v1'

export function createEmptyState(): PersistedState {
  return { version: 1, theme: 'light', activeAttempt: null, history: [] }
}

function isAttempt(value: unknown): value is Attempt {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const attempt = value as Partial<Attempt>
  if (typeof attempt.id !== 'string' || !attempt.id
    || !['exam', 'topic', 'retry'].includes(attempt.mode ?? '')
    || !['active', 'completed'].includes(attempt.status ?? '')
    || typeof attempt.title !== 'string'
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
      && order.length === 4
      && order.every((index) => Number.isInteger(index) && index >= 0 && index <= 3)
      && new Set(order).size === 4
      && (answer === null || (Number.isInteger(answer) && answer! >= 0 && answer! <= 3))
  })
}

export function loadState(storage: Storage): PersistedState {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (!raw) return createEmptyState()
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return createEmptyState()
    const value = parsed as Partial<PersistedState>
    if (value.version !== 1) return createEmptyState()

    return {
      version: 1,
      theme: value.theme === 'dark' ? 'dark' : 'light',
      activeAttempt: isAttempt(value.activeAttempt) && value.activeAttempt.status === 'active' ? value.activeAttempt : null,
      history: Array.isArray(value.history) ? value.history.filter((item) => isAttempt(item) && item.status === 'completed') : [],
    }
  } catch {
    return createEmptyState()
  }
}

export function saveState(storage: Storage, state: PersistedState): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function saveActiveAttempt(storage: Storage, attempt: Attempt): boolean {
  const state = loadState(storage)
  if (attempt.status !== 'active' || (state.activeAttempt && state.activeAttempt.id !== attempt.id)) return false
  return saveState(storage, { ...state, activeAttempt: attempt })
}

export function updateActiveAttempt(storage: Storage, attemptId: string, update: (latest: Attempt) => Attempt): { attempt: Attempt; saved: boolean } | null {
  const state = loadState(storage)
  const active = state.activeAttempt
  if (!active || active.id !== attemptId || active.status !== 'active') return null
  const nextAttempt = update(active)
  if (nextAttempt.id !== attemptId || nextAttempt.status !== 'active') return null
  return { attempt: nextAttempt, saved: saveState(storage, { ...state, activeAttempt: nextAttempt }) }
}

export function loadActiveAttempt(storage: Storage): Attempt | null {
  return loadState(storage).activeAttempt
}

export function clearActiveAttempt(storage: Storage, attemptId: string): boolean {
  const state = loadState(storage)
  if (state.activeAttempt?.id !== attemptId) return true
  return saveState(storage, { ...state, activeAttempt: null })
}

export function saveTheme(storage: Storage, theme: Theme): boolean {
  const state = loadState(storage)
  return saveState(storage, { ...state, theme })
}

export function completeAttempt(storage: Storage, attempt: Attempt): PersistedState {
  const state = loadState(storage)
  const alreadySaved = state.history.some((item) => item.id === attempt.id)
  if (alreadySaved || (state.activeAttempt && state.activeAttempt.id !== attempt.id)) return state
  const completed = state.activeAttempt?.id === attempt.id
    ? { ...state.activeAttempt, status: 'completed' as const, finishedAt: attempt.finishedAt }
    : { ...attempt, status: 'completed' as const }
  const history = [completed, ...state.history]
  const activeAttempt = null
  const next = { ...state, activeAttempt, history }
  return saveState(storage, next) ? next : state
}
