import { beforeEach, describe, expect, it } from 'vitest'
import {
  createExamAttempt,
  createRetryAttempt,
  createTopicAttempt,
  createTrainerAttempt,
  gradeAttempt,
  isAttemptExpired,
} from './attempts'
import { getFamilyId } from './questions'
import { geodesyQuestions } from '../data/questions'
import { GEODESY_TOPICS } from './topics'
import {
  updateActiveAttempt,
  completeAttempt,
  loadState,
  saveActiveAttempt,
} from './storage'
import type { Attempt, Question } from './types'

function question(id: string, topic = 'Математический анализ', parentId: string | null = null, correct = 0): Question {
  return {
    id,
    parent_id: parentId,
    source: 'fixture',
    type: 'calculation',
    topic,
    subtopic: 'Тестовая тема',
    difficulty: 'internal',
    question: `Условие ${id}`,
    options: ['A', 'B', 'C', 'D'],
    correct_index: correct,
    hint: 'Подсказка',
    formula: '$x + 1$',
    solution: 'Решение',
    verification_status: 'verified',
  }
}

function questionsInFamilies(count: number, perFamily = 16, topic = 'Математический анализ'): Question[] {
  return Array.from({ length: count }, (_, family) =>
    Array.from({ length: perFamily }, (_, item) => {
      const id = `Q-${family}-${item}`
      return question(id, topic, item === 0 ? null : `Q-${family}-0`, item % 4)
    }),
  ).flat()
}

const zeroRandom = () => 0

describe('family-aware question selection', () => {
  it('uses the question ID when parent_id is null or an empty string', () => {
    expect(getFamilyId(question('MATH-001', undefined, null))).toBe('MATH-001')
    expect(getFamilyId({ ...question('MATH-002'), parent_id: '' })).toBe('MATH-002')
    expect(getFamilyId({ ...question('MATH-003'), parent_id: ' MATH-001 ' })).toBe('MATH-001')
  })

  it('creates a 30-question exam with one question from each of 30 families', () => {
    const source = questionsInFamilies(60)
    const attempt = createExamAttempt(source, { now: 1_000, random: zeroRandom })
    const byId = new Map(source.map((item) => [item.id, item]))
    const selectedFamilies = attempt.questionIds.map((id) => getFamilyId(byId.get(id)!))

    expect(attempt.questionIds).toHaveLength(30)
    expect(new Set(attempt.questionIds).size).toBe(30)
    expect(new Set(selectedFamilies).size).toBe(30)
    expect(attempt.endsAt).toBe(1_000 + 45 * 60 * 1_000)
  })

  it('uses geodesy duplicate groups to prevent semantic repeats in the exam', () => {
    const byId = new Map(geodesyQuestions.map((item) => [item.id, item]))
    for (let sample = 0; sample < 100; sample += 1) {
      const attempt = createExamAttempt(geodesyQuestions, { subject: 'geodesy', idFactory: () => `geo-exam-${sample}` })
      const families = attempt.questionIds.map((id) => getFamilyId(byId.get(id)!))
      expect(attempt.questionIds, `sample ${sample}`).toHaveLength(30)
      expect(new Set(families).size, `sample ${sample}`).toBe(30)
      expect(attempt.questionIds.every((id) => id.startsWith('GEO-')), `sample ${sample}`).toBe(true)
      expect(attempt.endsAt! - attempt.startedAt, `sample ${sample}`).toBe(45 * 60 * 1_000)
    }
  })

  it('uses up to ten distinct source questions in geodesy topic tests and preserves three options on GEO-120', () => {
    const topic = GEODESY_TOPICS.find((item) => item.label === 'Теодолитная съёмка')!
    const attempt = createTopicAttempt(geodesyQuestions, topic.label, { subject: 'geodesy', random: zeroRandom })
    const byId = new Map(geodesyQuestions.map((item) => [item.id, item]))
    expect(attempt.questionIds).toHaveLength(Math.min(10, topic.questionCount ?? 0))
    expect(new Set(attempt.questionIds).size).toBe(Math.min(10, topic.questionCount ?? 0))
    expect(new Set(attempt.questionIds.map((id) => getFamilyId(byId.get(id)!))).size).toBeLessThan(attempt.questionIds.length)
    const geo120 = geodesyQuestions.find((item) => item.id === 'GEO-120')!
    const geo120Attempt = createTopicAttempt([geo120], geo120.topic, { subject: 'geodesy', random: zeroRandom })
    expect(geo120Attempt.questionIds).toContain('GEO-120')
    expect(geo120Attempt.optionOrders['GEO-120']).toHaveLength(3)
  })

  it('fills a 10-question topic test from eight families without repeating a question', () => {
    const source = questionsInFamilies(8, 16, 'Комплексные числа')
    const attempt = createTopicAttempt(source, 'Комплексные числа', { now: 2_000, random: zeroRandom })
    const byId = new Map(source.map((item) => [item.id, item]))

    expect(attempt.questionIds).toHaveLength(10)
    expect(new Set(attempt.questionIds).size).toBe(10)
    expect(attempt.questionIds.every((id) => byId.get(id)?.topic === 'Комплексные числа')).toBe(true)
    expect(attempt.endsAt).toBeNull()
  })

  it('stores a shuffled order as original option indexes so the correct option is recoverable', () => {
    const source = [question('Q-1', 'Математический анализ', null, 2)]
    const attempt = createTopicAttempt(source, 'Математический анализ', { now: 3_000, random: zeroRandom, limit: 1 })
    const order = attempt.optionOrders['Q-1']

    expect([...order].sort()).toEqual([0, 1, 2, 3])
    expect(order.indexOf(2)).toBeGreaterThanOrEqual(0)
    expect(source[0].options[order[order.indexOf(2)]]).toBe('C')
  })

  it('grades wrong and skipped answers as zero and counts opened hints once per question', () => {
    const source = [question('A', undefined, null, 0), question('B', undefined, null, 2), question('C')]
    const attempt: Attempt = {
      ...createTopicAttempt(source, 'Математический анализ', { now: 10_000, random: zeroRandom, limit: 3 }),
      answers: { A: 0, B: 1 },
      hintsUsed: ['A', 'B', 'B'],
      finishedAt: 16_000,
    }
    const summary = gradeAttempt(attempt, new Map(source.map((item) => [item.id, item])))

    expect(summary).toMatchObject({ correct: 1, incorrect: 1, skipped: 1, score: 33.3, elapsedMs: 6_000, hintCount: 2 })
    expect(summary.missedQuestionIds).toEqual(['B', 'C'])
  })

  it('retries only wrong and skipped questions and hides retry when all answers are correct', () => {
    const source = [question('A', undefined, null, 0), question('B', undefined, null, 1), question('C')]
    const previous: Attempt = {
      ...createTopicAttempt(source, 'Математический анализ', { now: 1_000, random: zeroRandom, limit: 3 }),
      answers: { A: 0, B: 2 },
    }

    const retry = createRetryAttempt(previous, source, { now: 2_000, random: zeroRandom })
    expect(retry?.questionIds).toHaveLength(2)
    expect(new Set(retry?.questionIds)).toEqual(new Set(['B', 'C']))
    expect(retry?.endsAt).toBeNull()
    expect(createRetryAttempt({ ...previous, answers: { A: 0, B: 1, C: 0 } }, source, { now: 2_000 })).toBeNull()
  })

  it('expires a timed attempt from its absolute end time', () => {
    const attempt = createExamAttempt(questionsInFamilies(30), { now: 0, random: zeroRandom })
    expect(isAttemptExpired(attempt, 45 * 60 * 1_000 - 1)).toBe(false)
    expect(isAttemptExpired(attempt, 45 * 60 * 1_000)).toBe(true)
  })

  it('creates an untimed 30-question trainer attempt across 30 unique families', () => {
    const source = questionsInFamilies(60)
    const attempt = createTrainerAttempt(source, { now: 1_000, random: zeroRandom })
    const byId = new Map(source.map((item) => [item.id, item]))
    const selectedFamilies = attempt.questionIds.map((id) => getFamilyId(byId.get(id)!))

    expect(attempt.mode).toBe('trainer')
    expect(attempt.questionIds).toHaveLength(30)
    expect(new Set(attempt.questionIds).size).toBe(30)
    expect(new Set(selectedFamilies).size).toBe(30)
    expect(attempt.endsAt).toBeNull()
    expect(isAttemptExpired(attempt, 1_000 + 999_999)).toBe(false)
  })
})

describe('local attempt persistence', () => {
  beforeEach(() => localStorage.clear())

  it('keeps chemistry progress and history separate from existing mathematics data', () => {
    const mathQuestion = question('MATH-LOCAL', 'Математический анализ')
    const chemistryQuestion = question('CHEM-LOCAL', 'Комплексные соединения')
    const mathAttempt = createTopicAttempt([mathQuestion], mathQuestion.topic, { now: 100, limit: 1 })
    const chemistryAttempt = createTopicAttempt([chemistryQuestion], chemistryQuestion.topic, { now: 200, limit: 1, subject: 'chemistry' })

    saveActiveAttempt(localStorage, mathAttempt, 'math')
    saveActiveAttempt(localStorage, chemistryAttempt, 'chemistry')
    expect(loadState(localStorage, 'math').activeAttempt?.id).toBe(mathAttempt.id)
    expect(loadState(localStorage, 'chemistry').activeAttempt?.id).toBe(chemistryAttempt.id)

    completeAttempt(localStorage, { ...chemistryAttempt, finishedAt: 300 }, 'chemistry')
    expect(loadState(localStorage, 'chemistry').history.map((attempt) => attempt.id)).toEqual([chemistryAttempt.id])
    expect(loadState(localStorage, 'math')).toMatchObject({ activeAttempt: { id: mathAttempt.id }, history: [] })
  })

  it('keeps geodesy progress separate from mathematics and chemistry', () => {
    const geodesyQuestion = geodesyQuestions.find((item) => item.id === 'GEO-120')!
    const geodesyAttempt = createTopicAttempt([geodesyQuestion], geodesyQuestion.topic, { now: 250, subject: 'geodesy', limit: 1 })
    saveActiveAttempt(localStorage, geodesyAttempt, 'geodesy')
    expect(loadState(localStorage, 'geodesy').activeAttempt?.subject).toBe('geodesy')
    expect(loadState(localStorage, 'math').activeAttempt).toBeNull()
    expect(loadState(localStorage, 'chemistry').activeAttempt).toBeNull()
    expect(localStorage.getItem('exam-prep:geodesy:state:v1')).not.toBeNull()
  })

  it('restores an active attempt and finalizes a completed attempt only once', () => {
    const questions = [question('A')]
    const active = createTopicAttempt(questions, 'Математический анализ', { now: 500, random: zeroRandom, limit: 1 })
    saveActiveAttempt(localStorage, active)
    expect(loadState(localStorage).activeAttempt?.id).toBe(active.id)

    const completed = { ...active, finishedAt: 900 }
    completeAttempt(localStorage, completed)
    completeAttempt(localStorage, completed)

    expect(loadState(localStorage).history).toHaveLength(1)
    expect(loadState(localStorage).activeAttempt).toBeNull()
  })

  it('preserves legacy math attempts without a subject field and keeps them out of chemistry state', () => {
    const item = question('LEGACY-MATH')
    const active = createTopicAttempt([item], item.topic, { now: 600, limit: 1 })
    const { subject: _subject, ...legacyActive } = active
    localStorage.setItem('exam-prep:state:v1', JSON.stringify({
      version: 1,
      theme: 'dark',
      activeAttempt: legacyActive,
      history: [],
    }))

    expect(loadState(localStorage)).toMatchObject({ theme: 'dark', activeAttempt: { id: active.id, subject: 'math' } })
    expect(loadState(localStorage, 'chemistry')).toMatchObject({ theme: 'dark', activeAttempt: null, history: [] })
  })

  it('recovers from invalid LocalStorage JSON with a clean state', () => {
    localStorage.setItem('exam-prep:state:v1', '{not valid json')
    expect(loadState(localStorage)).toEqual({ version: 1, theme: 'light', activeAttempt: null, history: [] })
  })

  it('merges independent tab updates against the latest active attempt and rejects stale writes', () => {
    const questions = [question('A'), question('B')]
    const active = createTopicAttempt(questions, 'Математический анализ', { now: 500, random: zeroRandom, limit: 2 })
    saveActiveAttempt(localStorage, active)

    updateActiveAttempt(localStorage, active.id, (latest) => ({ ...latest, currentIndex: 1 }))
    updateActiveAttempt(localStorage, active.id, (latest) => ({ ...latest, answers: { ...latest.answers, A: 2 } }))

    expect(loadState(localStorage).activeAttempt).toMatchObject({ currentIndex: 1, answers: { A: 2 } })
    completeAttempt(localStorage, { ...active, finishedAt: 900 })
    const afterFinish = loadState(localStorage)

    expect(updateActiveAttempt(localStorage, active.id, (latest) => ({ ...latest, currentIndex: 0 }))).toBeNull()
    expect(loadState(localStorage)).toEqual(afterFinish)
    expect(loadState(localStorage).history[0]).toMatchObject({ currentIndex: 1, answers: { A: 2 } })
  })

  it('persists and archives trainer attempts in localStorage', () => {
    const attempt = createTrainerAttempt(questionsInFamilies(30), { now: 1_000, random: zeroRandom })
    expect(saveActiveAttempt(localStorage, attempt)).toBe(true)
    expect(loadState(localStorage).activeAttempt).toMatchObject({ id: attempt.id, mode: 'trainer', endsAt: null })

    completeAttempt(localStorage, { ...attempt, status: 'completed', finishedAt: 5_000 })
    expect(loadState(localStorage).activeAttempt).toBeNull()
    expect(loadState(localStorage).history[0]).toMatchObject({ id: attempt.id, mode: 'trainer', status: 'completed' })
  })

  it('rejects parseable but structurally incomplete attempts from storage', () => {
    const item = question('DAMAGED')
    const active = createTopicAttempt([item], item.topic, { limit: 1 })
    const damaged = { ...active, optionOrders: {} }
    localStorage.setItem('exam-prep:state:v1', JSON.stringify({
      version: 1,
      theme: 'light',
      activeAttempt: damaged,
      history: [damaged],
    }))

    expect(loadState(localStorage)).toEqual({ version: 1, theme: 'light', activeAttempt: null, history: [] })
  })
})
