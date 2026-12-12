import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MathContent } from './MathContent'

describe('math text rendering', () => {
  it('renders inline and display math with KaTeX while keeping surrounding text', () => {
    const { container } = render(<MathContent content={'Найдите $x^2$ и сумму \\[\\sum_{i=1}^{n} i\\].'} />)

    expect(container.querySelectorAll('.katex').length).toBe(2)
    expect(container.textContent).toContain('Найдите')
    expect(container.textContent).toContain('сумму')
    expect(container.querySelector('.katex-error')).toBeNull()
  })

  it('does not show raw LaTeX commands when an expression is invalid', () => {
    const { container } = render(<MathContent content={'$\\notARealCommand{x}$'} />)

    expect(container.textContent).toContain('Формула недоступна')
    expect(container.textContent).not.toContain('notARealCommand')
    expect(container.querySelector('.math-error')).not.toBeNull()
  })

  it('keeps long inline formulas inside a locally scrollable 320px layout', () => {
    const { container } = render(<MathContent content={'Подсказка: $\\operatorname{rank}A=\\text{число линейно независимых строк матрицы }A$'} />)
    const inline = container.querySelector('.math-inline')

    expect(inline).toHaveStyle({ display: 'inline-block', maxWidth: '100%', overflowX: 'auto' })
  })

  it('supports parenthesized inline LaTeX delimiters', () => {
    const { container } = render(<MathContent content={'Значение \\(x\\) найдено.'} />)

    expect(container.querySelector('.katex')).not.toBeNull()
    expect(container.querySelector('.katex-error')).toBeNull()
  })
})
