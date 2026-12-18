import { describe, expect, it } from 'vitest'
import type { Question } from '../domain/types'
import mathRuRaw from './questions.json'
import mathKzRaw from './questions-kz.json'
import chemRuRaw from './chemistry-questions.json'
import chemKzRaw from './chemistry-questions-kz.json'
import geoRuRaw from './geodesy-questions.json'
import geoKzRaw from './geodesy-questions-kz.json'

const mathRu = mathRuRaw as Question[]
const mathKz = mathKzRaw as Question[]
const chemRu = chemRuRaw as Question[]
const chemKz = chemKzRaw as Question[]
const geoRu = geoRuRaw as Question[]
const geoKz = geoKzRaw as Question[]

describe('Kazakh question databases parity and integrity', () => {
  it.each([
    ['math', mathRu, mathKz, 960],
    ['chemistry', chemRu, chemKz, 171],
    ['geodesy', geoRu, geoKz, 180],
  ] as const)('%s keeps all IDs, metadata, option counts, and non-empty fields', (subject, ruList, kzList, expectedCount) => {
    expect(kzList).toHaveLength(expectedCount)
    expect(kzList.map((q) => q.id)).toEqual(ruList.map((q) => q.id))
    expect(new Set(kzList.map((q) => q.id)).size).toBe(expectedCount)

    for (let i = 0; i < ruList.length; i += 1) {
      const rq = ruList[i]
      const kq = kzList[i]
      expect(kq.parent_id ?? null, rq.id).toBe(rq.parent_id ?? null)
      expect(kq.duplicate_group_id ?? null, rq.id).toBe(rq.duplicate_group_id ?? null)
      expect(kq.topic, rq.id).toBe(rq.topic)
      expect(kq.source, rq.id).toBe(rq.source)
      expect(kq.type, rq.id).toBe(rq.type)
      expect(kq.correct_index, rq.id).toBe(rq.correct_index)
      expect(kq.options, rq.id).toHaveLength(rq.options.length)
      if (subject === 'math') {
        expect(new Set(kq.options).size, rq.id).toBe(4)
      }

      expect(kq.question.trim(), rq.id).not.toBe('')
      expect(kq.hint.trim(), rq.id).not.toBe('')
      expect(kq.solution.trim(), rq.id).not.toBe('')
      if (rq.formula.trim()) {
        expect(kq.formula.trim(), rq.id).not.toBe('')
      }

      const allText = [kq.question, ...kq.options, kq.hint, kq.formula, kq.solution].join('\n')
      expect(allText, rq.id).not.toContain('[[M')
      for (const opt of kq.options) {
        expect(opt.trim(), rq.id).not.toBe('')
      }
    }
  })
})
