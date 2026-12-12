import questionData from './questions.json'
import type { Question } from '../domain/types'

export const questions = questionData as Question[]
export const questionsById = new Map(questions.map((question) => [question.id, question]))
