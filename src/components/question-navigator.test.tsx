import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QuestionNavigator } from './QuestionNavigator'
import { createTopicAttempt } from '../domain/attempts'
import { questions } from '../data/questions'

describe('touch targets on the question navigator', () => {
  it('keeps question buttons at least 44px wide on phones', () => {
    const attempt = createTopicAttempt(questions, 'Математический анализ', { limit: 10 })
    render(<QuestionNavigator attempt={attempt} onNavigate={() => {}} compact />)

    expect(screen.getByRole('button', { name: 'Мобильная панель: Перейти к заданию 1' })).toHaveClass('size-11')
  })
})
