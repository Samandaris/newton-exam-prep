import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { createTopicAttempt, setAnswer } from '../domain/attempts'
import { completeAttempt } from '../domain/storage'
import { questions, questionsById } from '../data/questions'
import { HistoryPage } from './HistoryPage'

describe('test history', () => {
  beforeEach(() => localStorage.clear())

  it('lists completed attempts and links to their full review', async () => {
    const user = userEvent.setup()
    const base = createTopicAttempt(questions, 'Интегралы', { limit: 2, now: new Date('2026-12-10T09:30:00').getTime() })
    const q = questionsById.get(base.questionIds[0])!
    const attempt = { ...setAnswer(base, q.id, q.correct_index), status: 'completed' as const, finishedAt: base.startedAt + 60_000 }
    completeAttempt(localStorage, attempt)

    render(
      <MemoryRouter initialEntries={['/history']}>
        <Routes>
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/results/:attemptId" element={<div>Разбор открыт</div>} />
          <Route path="/math" element={<div>Математика открыта</div>} />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'История тестов' })).toBeInTheDocument()
    expect(screen.getByText('Тематический тест')).toBeInTheDocument()
    expect(screen.getByText('Тема: Интегралы')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'К математике' })).toHaveClass('min-h-11')
    expect(screen.getByText('01:00')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Открыть разбор' }))
    expect(await screen.findByText('Разбор открыт')).toBeInTheDocument()
  })

  it('shows a compact empty state', () => {
    render(
      <MemoryRouter initialEntries={['/history']}>
        <Routes><Route path="/history" element={<HistoryPage />} /></Routes>
      </MemoryRouter>,
    )
    expect(screen.getByText('Завершённых тестов пока нет')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /К математике/ }).some((link) => link.getAttribute('href') === '/math')).toBe(true)
  })
})
