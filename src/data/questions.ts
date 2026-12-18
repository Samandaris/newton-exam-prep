import questionData from './questions.json'
import chemistryQuestionData from './chemistry-questions.json'
import geodesyQuestionData from './geodesy-questions.json'
import type { Language, Question, Subject } from '../domain/types'

export const questions = questionData as Question[]
export const chemistryQuestions = chemistryQuestionData as Question[]
export const geodesyQuestions = geodesyQuestionData as Question[]
export const questionsBySubject = {
  math: questions,
  chemistry: chemistryQuestions,
  geodesy: geodesyQuestions,
}
export const questionsById = new Map(questions.map((question) => [question.id, question]))
export const chemistryQuestionsById = new Map(chemistryQuestions.map((question) => [question.id, question]))
export const geodesyQuestionsById = new Map(geodesyQuestions.map((question) => [question.id, question]))

const kzQuestionsCache: Partial<Record<Subject, Question[]>> = {}
const kzQuestionMapsCache: Partial<Record<Subject, Map<string, Question>>> = {}
const kzLoadPromises: Partial<Record<Subject, Promise<Question[]>>> = {}

export function getQuestionsForSubject(subject: Subject): Question[] {
  return questionsBySubject[subject]
}

export function getQuestionMapForSubject(subject: Subject): Map<string, Question> {
  if (subject === 'chemistry') return chemistryQuestionsById
  if (subject === 'geodesy') return geodesyQuestionsById
  return questionsById
}

export function getCachedQuestionsForSubject(subject: Subject, language: Language): Question[] | null {
  if (language === 'ru') return getQuestionsForSubject(subject)
  return kzQuestionsCache[subject] ?? null
}

export function getCachedQuestionMapForSubject(subject: Subject, language: Language): Map<string, Question> | null {
  if (language === 'ru') return getQuestionMapForSubject(subject)
  return kzQuestionMapsCache[subject] ?? null
}

async function importKzBank(subject: Subject): Promise<Question[]> {
  if (subject === 'chemistry') {
    const mod = await import('./chemistry-questions-kz.json')
    return mod.default as Question[]
  }
  if (subject === 'geodesy') {
    const mod = await import('./geodesy-questions-kz.json')
    return mod.default as Question[]
  }
  const mod = await import('./questions-kz.json')
  return mod.default as Question[]
}

export function loadQuestionsForSubject(subject: Subject, language: Language): Promise<Question[]> {
  if (language === 'ru') return Promise.resolve(getQuestionsForSubject(subject))
  const cached = kzQuestionsCache[subject]
  if (cached) return Promise.resolve(cached)

  const existing = kzLoadPromises[subject]
  if (existing) return existing

  const promise = importKzBank(subject)
    .then((items) => {
      kzQuestionsCache[subject] = items
      kzQuestionMapsCache[subject] = new Map(items.map((item) => [item.id, item]))
      return items
    })
    .catch((error: unknown) => {
      delete kzLoadPromises[subject]
      throw error
    })

  kzLoadPromises[subject] = promise
  return promise
}
