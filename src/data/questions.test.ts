import { describe, expect, it } from 'vitest'
import * as questionModule from './questions'
import * as topicModule from '../domain/topics'
import type { Question } from '../domain/types'
import questions from './questions.json'
import { geodesyQuestions } from './questions'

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

describe('prepared chemistry database', () => {
  const chemistryQuestions = (questionModule as typeof questionModule & { chemistryQuestions?: Question[] }).chemistryQuestions
  const chemistryTopics = (topicModule as typeof topicModule & { CHEMISTRY_TOPICS?: { label: string; questionCount: number }[] }).CHEMISTRY_TOPICS

  it('loads all 171 unique chemistry questions without altering the math bank', () => {
    expect(chemistryQuestions).toHaveLength(171)
    expect(new Set(chemistryQuestions?.map((question) => question.id)).size).toBe(171)
    expect(questions).toHaveLength(960)
    expect(chemistryQuestions?.every((question) => question.id.startsWith('CHEM-'))).toBe(true)
  })

  it('exposes the six supplied chemistry categories with correct counts', () => {
    expect(chemistryTopics).toHaveLength(6)
    expect(chemistryTopics?.reduce((sum, topic) => sum + (topic.questionCount ?? 0), 0)).toBe(171)
  })

  it('keeps corrected chemistry wording and answer indices from the final archive', () => {
    const byId = new Map(chemistryQuestions?.map((question) => [question.id, question]))
    expect(byId.get('CHEM-059')).toMatchObject({ question: expect.stringContaining('Fe равна +3'), correct_index: 0, options: ['−3', '−2', '+1', '+6'] })
    expect(byId.get('CHEM-128')?.options[2]).toContain('ионная проводимость через электролит')
    expect(byId.get('CHEM-051')?.options[3]).toBe('CaO (оксид кальция)')
  })
})

describe('prepared geodesy database', () => {
  const geodesyTopics = (topicModule as typeof topicModule & { GEODESY_TOPICS?: { label: string; questionCount: number; uniqueFamilyCount: number }[] }).GEODESY_TOPICS

  it('loads all 180 original IDs in order and keeps correct indexes within each option list', () => {
    expect(geodesyQuestions).toHaveLength(180)
    expect(geodesyQuestions.map((question) => question.id)).toEqual(Array.from({ length: 180 }, (_, index) => `GEO-${String(index + 1).padStart(3, '0')}`))
    expect(new Set(geodesyQuestions.map((question) => question.id)).size).toBe(180)
    for (const question of geodesyQuestions) {
      expect(question.question.trim(), question.id).not.toBe('')
      expect(question.options.length, question.id).toBeGreaterThanOrEqual(3)
      expect(question.options.length, question.id).toBeLessThanOrEqual(4)
      expect(question.correct_index, question.id).toBeGreaterThanOrEqual(0)
      expect(question.correct_index, question.id).toBeLessThan(question.options.length)
      expect(question.hint.trim(), question.id).not.toBe('')
      expect(question.solution.trim(), question.id).not.toBe('')
    }
  })

  it('retains all six categories and the 25 supplied semantic repeat groups', () => {
    expect(geodesyTopics).toHaveLength(6)
    expect(geodesyTopics?.reduce((sum, topic) => sum + (topic.questionCount ?? 0), 0)).toBe(180)
    const duplicateGroups = new Set(geodesyQuestions.map((question) => question.duplicate_group_id).filter(Boolean))
    expect(duplicateGroups.size).toBe(25)
    expect(geodesyQuestions.filter((question) => question.id === 'GEO-120')[0].options).toHaveLength(3)
  })

  it('includes the five required corrections in the active question bank', () => {
    const byId = new Map(geodesyQuestions.map((question) => [question.id, question]))
    expect(byId.get('GEO-082')?.options[byId.get('GEO-082')!.correct_index]).toBe('+2 м')
    for (const id of ['GEO-119', 'GEO-130']) expect(byId.get(id)?.options[byId.get(id)!.correct_index]).toBe('20″')
    expect(byId.get('GEO-137')?.options[byId.get('GEO-137')!.correct_index]).toBe('Отметка соответствующей горизонтали')
    expect(byId.get('GEO-176')?.options[byId.get('GEO-176')!.correct_index]).toBe('координаты вершин')
  })
})
