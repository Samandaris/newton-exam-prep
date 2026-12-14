import questionData from './questions.json'
import chemistryQuestionData from './chemistry-questions.json'
import geodesyQuestionData from './geodesy-questions.json'
import type { Question } from '../domain/types'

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

export function getQuestionsForSubject(subject: 'math' | 'chemistry' | 'geodesy'): Question[] {
  return questionsBySubject[subject]
}

export function getQuestionMapForSubject(subject: 'math' | 'chemistry' | 'geodesy'): Map<string, Question> {
  if (subject === 'chemistry') return chemistryQuestionsById
  if (subject === 'geodesy') return geodesyQuestionsById
  return questionsById
}
