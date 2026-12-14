import chemistryTopicData from '../data/chemistry-topics.json'
import geodesyTopicData from '../data/geodesy-topics.json'
import type { Subject } from './types'

export interface TopicDefinition {
  id: string
  label: string
  storedTopic: string
  description: string
  questionCount?: number
  uniqueFamilyCount?: number
}

export const MATH_TOPICS: TopicDefinition[] = [
  {
    id: 'analysis',
    label: 'Математический анализ',
    storedTopic: 'Математический анализ',
    description: 'Пределы, производные и исследование функций',
  },
  {
    id: 'integrals',
    label: 'Интегралы',
    storedTopic: 'Интегральное исчисление',
    description: 'Неопределённые, определённые и несобственные интегралы',
  },
  {
    id: 'geometry',
    label: 'Аналитическая геометрия',
    storedTopic: 'Аналитическая геометрия',
    description: 'Векторы, прямые, плоскости и кривые',
  },
  {
    id: 'linear-algebra',
    label: 'Линейная алгебра',
    storedTopic: 'Линейная алгебра',
    description: 'Матрицы, определители и системы уравнений',
  },
  {
    id: 'complex',
    label: 'Комплексные числа',
    storedTopic: 'Комплексные числа',
    description: 'Алгебраическая и тригонометрическая формы',
  },
]

export const CHEMISTRY_TOPICS: TopicDefinition[] = chemistryTopicData.map((topic) => ({
  id: topic.id,
  label: topic.label,
  storedTopic: topic.storedTopic,
  description: topic.description,
  questionCount: topic.questionCount,
}))

export const GEODESY_TOPICS: TopicDefinition[] = geodesyTopicData.map((topic) => ({
  id: topic.id,
  label: topic.label,
  storedTopic: topic.storedTopic,
  description: topic.description,
  questionCount: topic.questionCount,
  uniqueFamilyCount: topic.uniqueFamilyCount,
}))

export function getTopicsForSubject(subject: Subject): TopicDefinition[] {
  if (subject === 'chemistry') return CHEMISTRY_TOPICS
  if (subject === 'geodesy') return GEODESY_TOPICS
  return MATH_TOPICS
}

export function getStoredTopic(topic: string, subject: Subject = 'math'): string {
  return getTopicsForSubject(subject).find((item) => item.label === topic || item.storedTopic === topic)?.storedTopic ?? topic
}

export function getDisplayTopic(topic: string): string {
  return [...MATH_TOPICS, ...CHEMISTRY_TOPICS, ...GEODESY_TOPICS].find((item) => item.storedTopic === topic)?.label ?? topic
}
