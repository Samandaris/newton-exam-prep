import questionData from './questions.json'
import chemistryQuestionData from './chemistry-questions.json'
import type { Question } from '../domain/types'

export const questions = questionData as Question[]
export const chemistryQuestions = chemistryQuestionData as Question[]
export const questionsBySubject = {
  math: questions,
  chemistry: chemistryQuestions,
}
export const questionsById = new Map(questions.map((question) => [question.id, question]))
export const chemistryQuestionsById = new Map(chemistryQuestions.map((question) => [question.id, question]))

export function getQuestionsForSubject(subject: 'math' | 'chemistry'): Question[] {
  return questionsBySubject[subject]
}

export function getQuestionMapForSubject(subject: 'math' | 'chemistry'): Map<string, Question> {
  return subject === 'chemistry' ? chemistryQuestionsById : questionsById
}
