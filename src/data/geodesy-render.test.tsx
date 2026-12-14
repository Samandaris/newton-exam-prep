import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MathContent } from '../components/MathContent'
import { geodesyQuestions } from './questions'

describe('KaTeX coverage for the geodesy question bank', () => {
  it('renders the prompt, choices, formula, hint, and solution for all 180 questions', () => {
    const fields = geodesyQuestions.flatMap((question) => [
      question.question,
      ...question.options,
      question.formula,
      question.hint,
      question.solution,
    ])
    const { container } = render(<div>{fields.map((content, index) => <div data-field-index={index} key={index}><MathContent content={content} /></div>)}</div>)

    expect(geodesyQuestions).toHaveLength(180)
    expect(container.querySelectorAll('[data-field-index]')).toHaveLength(fields.length)
    const errors = [...container.querySelectorAll('.math-error')].map((error) => {
      const index = Number(error.closest('[data-field-index]')?.getAttribute('data-field-index'))
      return { index, content: fields[index] }
    })
    expect(errors).toEqual([])
  }, 30_000)
})
