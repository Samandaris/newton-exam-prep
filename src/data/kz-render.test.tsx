import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MathContent } from '../components/MathContent'
import type { Question } from '../domain/types'
import mathKzRaw from './questions-kz.json'
import chemKzRaw from './chemistry-questions-kz.json'
import geoKzRaw from './geodesy-questions-kz.json'

const mathKz = mathKzRaw as Question[]
const chemKz = chemKzRaw as Question[]
const geoKz = geoKzRaw as Question[]

function assertZeroMathErrors(label: string, list: Question[]) {
  const fields = list.flatMap((question) => [
    question.question,
    ...question.options,
    question.formula,
    question.hint,
    question.solution,
  ])
  const { container } = render(
    <div>
      {fields.map((content, index) => (
        <div data-field-index={index} key={index}>
          <MathContent content={content} />
        </div>
      ))}
    </div>,
  )

  const errors = [...container.querySelectorAll('.math-error')].map((error) => {
    const index = Number(error.closest('[data-field-index]')?.getAttribute('data-field-index'))
    return { label, index, content: fields[index] }
  })
  expect(errors).toEqual([])
}

describe('KaTeX coverage for all 1,311 Kazakh questions', () => {
  it('renders all 960 Kazakh math questions without math errors', () => {
    expect(mathKz).toHaveLength(960)
    assertZeroMathErrors('math', mathKz)
  }, 45_000)

  it('renders all 171 Kazakh chemistry and 180 Kazakh geodesy questions without math errors', () => {
    expect(chemKz).toHaveLength(171)
    expect(geoKz).toHaveLength(180)
    assertZeroMathErrors('chemistry', chemKz)
    assertZeroMathErrors('geodesy', geoKz)
  }, 30_000)
})
