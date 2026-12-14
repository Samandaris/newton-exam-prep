import type { Question } from './types'

export function getFamilyId(question: Pick<Question, 'id' | 'parent_id'> & Partial<Pick<Question, 'duplicate_group_id'>>): string {
  return question.duplicate_group_id?.trim() || question.parent_id?.trim() || question.id
}

export function groupQuestionsByFamily(questions: Question[]): Map<string, Question[]> {
  const families = new Map<string, Question[]>()
  for (const question of questions) {
    const familyId = getFamilyId(question)
    const family = families.get(familyId) ?? []
    family.push(question)
    families.set(familyId, family)
  }
  return families
}
