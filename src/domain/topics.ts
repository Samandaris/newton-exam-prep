export interface TopicDefinition {
  id: string
  label: string
  storedTopic: string
  description: string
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

export function getStoredTopic(topic: string): string {
  return MATH_TOPICS.find((item) => item.label === topic || item.storedTopic === topic)?.storedTopic ?? topic
}

export function getDisplayTopic(topic: string): string {
  return MATH_TOPICS.find((item) => item.storedTopic === topic)?.label ?? topic
}
