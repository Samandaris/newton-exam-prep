import { useCallback, useEffect, useState } from 'react'
import type { Language, Question, Subject } from '../domain/types'
import {
  getCachedQuestionMapForSubject,
  getCachedQuestionsForSubject,
  loadQuestionsForSubject,
} from './questions'

export interface SubjectQuestionsState {
  questions: Question[] | null
  questionsById: Map<string, Question> | null
  loading: boolean
  error: boolean
  retry: () => void
}

export function useSubjectQuestions(subject: Subject | undefined, language: Language): SubjectQuestionsState {
  const [reloadTick, setReloadTick] = useState(0)
  const [loadedTick, setLoadedTick] = useState(0)
  const [failedKey, setFailedKey] = useState<string | null>(null)

  const cachedQuestions = subject ? getCachedQuestionsForSubject(subject, language) : null
  const cachedMap = subject ? getCachedQuestionMapForSubject(subject, language) : null
  const currentKey = subject ? `${subject}:${language}:${reloadTick}` : null
  const hasError = currentKey !== null && failedKey === currentKey && !cachedQuestions
  const needsLoad = Boolean(subject && language === 'kz' && !cachedQuestions && !hasError)

  useEffect(() => {
    if (!subject || language === 'ru' || getCachedQuestionsForSubject(subject, language)) return
    let cancelled = false
    loadQuestionsForSubject(subject, language)
      .then(() => {
        if (!cancelled) {
          setFailedKey(null)
          setLoadedTick((tick) => tick + 1)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailedKey(`${subject}:${language}:${reloadTick}`)
        }
      })
    return () => {
      cancelled = true
    }
  }, [subject, language, reloadTick])

  const retry = useCallback(() => {
    setFailedKey(null)
    setReloadTick((tick) => tick + 1)
  }, [])

  // Reference loadedTick so ESLint/oxlint knows it drives re-render after async cache fill
  void loadedTick

  return {
    questions: cachedQuestions,
    questionsById: cachedMap,
    loading: needsLoad,
    error: hasError,
    retry,
  }
}
