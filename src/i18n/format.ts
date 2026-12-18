import { getDisplayTopic } from '../domain/topics'
import type { Attempt, Language, Subject } from '../domain/types'
import { getTranslations } from './translations'

export function getLocale(language: Language): string {
  return language === 'kz' ? 'kk-KZ' : 'ru-RU'
}

export function getSubjectName(subject: Subject, language: Language): string {
  return getTranslations(language).subjects[subject]
}

export function getSubjectBackLabel(subject: Subject, language: Language): string {
  return getTranslations(language).subjectBack[subject]
}

export function getAttemptTitle(attempt: Pick<Attempt, 'mode' | 'topic'>, language: Language): string {
  const t = getTranslations(language)
  if (attempt.mode === 'exam') return t.history.modes.exam
  if (attempt.mode === 'trainer') return t.history.modes.trainer
  if (attempt.mode === 'retry') {
    return attempt.topic
      ? `${t.history.modes.retry} · ${getDisplayTopic(attempt.topic, language)}`
      : t.history.modes.retry
  }
  return attempt.topic ? getDisplayTopic(attempt.topic, language) : t.history.modes.topic
}

export function accessibleOptionText(value: string, language: Language): string {
  const divideWord = language === 'kz' ? 'бөлу' : 'делить на'
  const multiplyWord = language === 'kz' ? 'көбейту' : 'умножить на'
  return value
    .replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, `$1 ${divideWord} $2`)
    .replace(/\\(?:cdot|times)/g, ` ${multiplyWord} `)
    .replace(/\\pi\b/g, ' пи ')
    .replace(/\\(tan|cot|sin|cos|sec|csc)\b/g, ' $1 ')
    .replace(/\\(?:int|sum|sqrt)\b/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[${}_^]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
