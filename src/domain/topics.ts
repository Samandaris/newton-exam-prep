import chemistryTopicData from '../data/chemistry-topics.json'
import geodesyTopicData from '../data/geodesy-topics.json'
import { TOPIC_TRANSLATIONS_KZ } from '../i18n/kz'
import type { Language, Subject } from './types'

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

function localizeTopic(topic: TopicDefinition, language: Language): TopicDefinition {
  if (language === 'ru') return topic
  const translated = TOPIC_TRANSLATIONS_KZ[topic.storedTopic]
  if (!translated) return topic
  return {
    ...topic,
    label: translated.label,
    description: translated.description,
  }
}

export function getTopicsForSubject(subject: Subject, language: Language = 'ru'): TopicDefinition[] {
  const topics = subject === 'chemistry'
    ? CHEMISTRY_TOPICS
    : subject === 'geodesy'
      ? GEODESY_TOPICS
      : MATH_TOPICS
  return language === 'ru' ? topics : topics.map((topic) => localizeTopic(topic, language))
}

export function getStoredTopic(topic: string, subject: Subject = 'math'): string {
  return getTopicsForSubject(subject).find((item) => item.label === topic || item.storedTopic === topic)?.storedTopic ?? topic
}

export function getDisplayTopic(topic: string, language: Language = 'ru'): string {
  const found = [...MATH_TOPICS, ...CHEMISTRY_TOPICS, ...GEODESY_TOPICS].find(
    (item) => item.storedTopic === topic || item.label === topic,
  )
  if (!found) return topic
  if (language === 'kz') {
    return TOPIC_TRANSLATIONS_KZ[found.storedTopic]?.label ?? found.label
  }
  return found.label
}
