import { describe, expect, it } from 'vitest'
import { questions, questionsById } from '../data/questions'
import { getHintPresentation } from './hint-policy'
import { getFamilyId } from './questions'

describe('answer-safe hint presentation', () => {
  it.each([
    ['MATH-016', 'нулев', '0'],
    ['MATH-034', 'π', 'pi'],
    ['MATH-042', 'бесконеч', 'интегрирован'],
    ['MATH-049', 'аргумент', ''],
    ['MATH-059', 'tan', ''],
  ])('removes answer-revealing source hint for %s', (id, forbiddenHint, forbiddenFormula) => {
    const question = questionsById.get(id)!
    const presentation = getHintPresentation(question)

    expect(presentation.hint.toLowerCase()).not.toContain(forbiddenHint.toLowerCase())
    if (forbiddenFormula) expect(presentation.formula?.toLowerCase() ?? '').not.toContain(forbiddenFormula.toLowerCase())
    if (id === 'MATH-059') expect(presentation.formula).toBeUndefined()
  })

  it('localizes the generated English hint without revealing the expected integral', () => {
    const question = questionsById.get('MATH-060-G01')!
    const presentation = getHintPresentation(question)

    expect(presentation.hint).not.toContain('Use')
    expect(presentation.hint).toContain('подстановки')
    expect(presentation.hint).not.toContain('2t')
    expect(presentation.formula).toBeUndefined()
  })

  it('localizes every item in the generated English hint family', () => {
    const family = questions.filter((question) => getFamilyId(question) === 'MATH-060')

    expect(family).toHaveLength(16)
    for (const question of family) {
      const presentation = getHintPresentation(question)
      expect(presentation.hint).not.toMatch(/\bUse\b|\bdx\b/)
      expect(presentation.formula).toBeUndefined()
    }
  })

  it('preserves a checked hint and formula when neither reveals the correct option', () => {
    const question = questionsById.get('MATH-026')!
    const presentation = getHintPresentation(question)

    expect(presentation.hint).toBe(question.hint)
    expect(presentation.formula).toBe(question.formula)
  })
})
