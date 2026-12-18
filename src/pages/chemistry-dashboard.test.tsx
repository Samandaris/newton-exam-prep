import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { chemistryQuestions } from '../data/questions'
import { CHEMISTRY_TOPICS } from '../domain/topics'
import { loadState } from '../domain/storage'
import { ChemistryDashboardPage } from './ChemistryDashboardPage'

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={['/chemistry']}>
      <Routes>
        <Route path="/chemistry" element={<ChemistryDashboardPage />} />
        <Route path="/quiz/:attemptId" element={<div>Химический тест открыт</div>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('chemistry dashboard', () => {
  beforeEach(() => localStorage.clear())

  it('defaults to untimed 30-question trainer mode with chemistry side backdrop', async () => {
    const user = userEvent.setup()
    const { container } = renderDashboard()

    expect(container.querySelector('.quiz-backdrop[data-quiz-subject="chemistry"]')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Химия', level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Тренажёр/i })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByText('30 заданий')).toBeInTheDocument()
    expect(screen.getByText('Без таймера')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Запустить тренажёр/ }))

    expect(await screen.findByText('Химический тест открыт')).toBeInTheDocument()
    const attempt = loadState(localStorage, 'chemistry').activeAttempt!
    expect(attempt.subject).toBe('chemistry')
    expect(attempt.mode).toBe('trainer')
    expect(attempt.questionIds).toHaveLength(30)
    expect(new Set(attempt.questionIds).size).toBe(30)
    expect(attempt.endsAt).toBeNull()
  })

  it('offers a 30-question shuffled chemistry exam with a 45-minute timer', async () => {
    const user = userEvent.setup()
    renderDashboard()

    expect(screen.getByRole('heading', { name: 'Химия', level: 1 })).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: /Тест \(Экзамен\)/i }))
    expect(screen.getByText('30 заданий')).toBeInTheDocument()
    expect(screen.getByText('45 минут')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Начать тест/ }))

    expect(await screen.findByText('Химический тест открыт')).toBeInTheDocument()
    const attempt = loadState(localStorage, 'chemistry').activeAttempt!
    expect(attempt.subject).toBe('chemistry')
    expect(attempt.mode).toBe('exam')
    expect(attempt.questionIds).toHaveLength(30)
    expect(new Set(attempt.questionIds).size).toBe(30)
    expect(attempt.endsAt! - attempt.startedAt).toBe(45 * 60 * 1_000)
    for (const id of attempt.questionIds) {
      expect(attempt.optionOrders[id].slice().sort()).toEqual([0, 1, 2, 3])
    }
  })

  it('offers all six categories with counts and starts ten untimed questions in the selected category', async () => {
    const user = userEvent.setup()
    renderDashboard()

    expect(CHEMISTRY_TOPICS).toHaveLength(6)
    for (const topic of CHEMISTRY_TOPICS) {
      expect(screen.getByText(topic.label)).toBeInTheDocument()
      expect(screen.getByText(`${topic.questionCount} заданий доступно`)).toBeInTheDocument()
    }

    const topic = CHEMISTRY_TOPICS[0]
    await user.click(screen.getByRole('button', { name: new RegExp(topic.label) }))
    await waitFor(() => expect(loadState(localStorage, 'chemistry').activeAttempt?.questionIds).toHaveLength(10))

    const attempt = loadState(localStorage, 'chemistry').activeAttempt!
    expect(attempt.topic).toBe(topic.storedTopic)
    expect(attempt.endsAt).toBeNull()
    expect(new Set(attempt.questionIds).size).toBe(10)
    expect(attempt.questionIds.every((id) => chemistryQuestions.find((question) => question.id === id)?.topic === topic.storedTopic)).toBe(true)
  })
})
