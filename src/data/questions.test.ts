import { describe, expect, it } from 'vitest'
import questions from './questions.json'

describe('prepared math database', () => {
  it('contains all 960 verified questions with unique internal IDs', () => {
    expect(questions).toHaveLength(960)
    expect(new Set(questions.map((question) => question.id)).size).toBe(960)
  })

  it('has four distinct answer choices and one valid correct index per question', () => {
    for (const question of questions) {
      expect(question.options, question.id).toHaveLength(4)
      expect(new Set(question.options).size, question.id).toBe(4)
      expect(question.correct_index, question.id).toBeGreaterThanOrEqual(0)
      expect(question.correct_index, question.id).toBeLessThan(4)
    }
  })

  it('normalizes blank original parent IDs into 60 complete families', () => {
    const groups = new Map<string, number>()
    for (const question of questions) {
      const familyId = question.parent_id?.trim() || question.id
      groups.set(familyId, (groups.get(familyId) ?? 0) + 1)
    }

    expect(groups.size).toBe(60)
    expect([...groups.values()].every((size) => size === 16)).toBe(true)
  })

  it('has complete display content for the question, hint, formula, and solution', () => {
    for (const question of questions) {
      expect(question.question.trim(), question.id).not.toBe('')
      expect(question.hint.trim(), question.id).not.toBe('')
      expect(question.formula.trim(), question.id).not.toBe('')
      expect(question.solution.trim(), question.id).not.toBe('')
    }
  })
})
