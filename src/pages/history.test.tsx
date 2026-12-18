import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { createTopicAttempt, createTrainerAttempt, setAnswer } from '../domain/attempts'
import { completeAttempt, LANGUAGE_STORAGE_KEY } from '../domain/storage'
import { LanguageProvider } from '../state/LanguageProvider'
import { chemistryQuestions, geodesyQuestions, questions, questionsById } from '../data/questions'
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

  it('shows chemistry history without mixing in mathematics attempts', () => {
    const mathAttempt = createTopicAttempt(questions, 'Интегралы', { limit: 1 })
    const mathCompleted = { ...mathAttempt, status: 'completed' as const, finishedAt: mathAttempt.startedAt + 1_000 }
    completeAttempt(localStorage, mathCompleted)

    const chemistryQuestion = chemistryQuestions.find((question) => question.id === 'CHEM-059')!
    const chemistryAttempt = createTopicAttempt([chemistryQuestion], chemistryQuestion.topic, { limit: 1, subject: 'chemistry' })
    const chemistryCompleted = { ...chemistryAttempt, status: 'completed' as const, finishedAt: chemistryAttempt.startedAt + 2_000 }
    completeAttempt(localStorage, chemistryCompleted, 'chemistry')

    render(
      <MemoryRouter initialEntries={['/chemistry/history']}>
        <HistoryPage subject="chemistry" />
      </MemoryRouter>,
    )

    expect(screen.getByText('Химия')).toBeInTheDocument()
    expect(screen.getByText(`Тема: ${chemistryQuestion.topic}`)).toBeInTheDocument()
    expect(screen.queryByText('Тема: Интегралы')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'К химии' })).toHaveAttribute('href', '/chemistry')
    expect(screen.getByText('0 из 1 верно')).toBeInTheDocument()
  })

  it('shows geodesy attempts and uses geodesy-only history and navigation', () => {
    const question = geodesyQuestions.find((item) => item.id === 'GEO-120')!
    const attempt = createTopicAttempt([question], question.topic, { limit: 1, subject: 'geodesy' })
    completeAttempt(localStorage, { ...attempt, status: 'completed', finishedAt: attempt.startedAt + 2_000 }, 'geodesy')
    const mathAttempt = createTopicAttempt(questions, 'Интегралы', { limit: 1 })
    completeAttempt(localStorage, { ...mathAttempt, status: 'completed', finishedAt: mathAttempt.startedAt + 1_000 })

    render(
      <MemoryRouter initialEntries={['/geodesy/history']}>
        <HistoryPage subject="geodesy" />
      </MemoryRouter>,
    )

    expect(screen.getByText('Геодезия')).toBeInTheDocument()
    expect(screen.getByText(`Тема: ${question.topic}`)).toBeInTheDocument()
    expect(screen.queryByText('Тема: Интегралы')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'К геодезии' })).toHaveAttribute('href', '/geodesy')
    expect(screen.getByText('0 из 1 верно')).toBeInTheDocument()
  })

  it('shows a trainer badge for completed trainer attempts in RU and KZ', () => {
    const attempt = createTrainerAttempt(questions, { now: new Date('2026-12-10T09:30:00').getTime() })
    completeAttempt(localStorage, { ...attempt, status: 'completed', finishedAt: attempt.startedAt + 120_000 })

    const first = render(
      <MemoryRouter initialEntries={['/history']}>
        <LanguageProvider>
          <HistoryPage />
        </LanguageProvider>
      </MemoryRouter>,
    )
    expect(screen.getByText('Пробный экзамен')).toBeInTheDocument()
    expect(screen.getByText('Тренажёр')).toBeInTheDocument()
    first.unmount()

    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'kz')
    render(
      <MemoryRouter initialEntries={['/history']}>
        <LanguageProvider>
          <HistoryPage />
        </LanguageProvider>
      </MemoryRouter>,
    )
    expect(screen.getByText('Сынақ емтихан')).toBeInTheDocument()
    expect(screen.getByText('Жаттықтырушы')).toBeInTheDocument()
  })
})
