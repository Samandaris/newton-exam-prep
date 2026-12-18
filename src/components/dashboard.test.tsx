import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { createExamAttempt } from '../domain/attempts'
import { loadState, saveActiveAttempt } from '../domain/storage'
import { questions } from '../data/questions'
import { HomePage } from '../pages/HomePage'
import { MathDashboardPage } from '../pages/MathDashboardPage'
import { ThemeProvider } from '../state/ThemeProvider'
import { ThemeToggle } from './ThemeToggle'

describe('home and subject navigation', () => {
  beforeEach(() => localStorage.clear())
  it('shows Mathematics, Chemistry, and Geodesy as available while English remains upcoming', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>)

    expect(screen.getByRole('heading', { level: 1, name: 'NEWTON' })).toBeInTheDocument()
    expect(screen.getByText('Подготовка к экзаменам')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /математика/i })).toHaveAttribute('href', '/math')
    expect(screen.getByText('Английский язык')).toBeInTheDocument()
    expect(screen.getByText('Геодезия')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /геодезия/i })).toHaveAttribute('href', '/geodesy')
    expect(screen.getByText('Химия')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /химия/i })).toHaveAttribute('href', '/chemistry')
    expect(within(screen.getByRole('link', { name: /химия/i })).getByText(/171 задан/i)).toBeInTheDocument()
    expect(within(screen.getByRole('link', { name: /химия/i })).getByText(/6 тематических категори/i)).toBeInTheDocument()
    expect(within(screen.getByRole('link', { name: /геодезия/i })).getByText(/180 задан/i)).toBeInTheDocument()
    expect(screen.getAllByText('Скоро')).toHaveLength(1)
  })

  it('keeps the mathematics dashboard to exam and topic tests with trainer selected by default and side backdrops', async () => {
    const user = userEvent.setup()
    const { container } = render(<MemoryRouter><MathDashboardPage /></MemoryRouter>)

    expect(container.querySelector('.quiz-backdrop[data-quiz-subject="math"]')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Пробный экзамен' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Тесты по темам' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /история тестов/i })).toHaveAttribute('href', '/history')
    expect(screen.getByText('Режим прохождения:')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Тренажёр/i })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: /Тест \(Экзамен\)/i })).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByText('Новое')).toBeInTheDocument()
    expect(screen.getByText('Без таймера')).toBeInTheDocument()
    expect(screen.getByText('Ответы и объяснения')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /запустить тренажёр/i })).toHaveLength(1)

    await user.click(screen.getByRole('radio', { name: /Тест \(Экзамен\)/i }))
    expect(screen.getByRole('radio', { name: /Тест \(Экзамен\)/i })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByText('45 минут')).toBeInTheDocument()
    expect(screen.getByText('4 варианта ответа')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /начать тест/i })).toHaveLength(1)

    for (const topic of ['Математический анализ', 'Интегралы', 'Аналитическая геометрия', 'Линейная алгебра', 'Комплексные числа']) {
      expect(screen.getByRole('button', { name: new RegExp(topic) })).toBeInTheDocument()
    }
    expect(screen.queryByText(/original|generated|difficulty|сложност/i)).not.toBeInTheDocument()
  })

  it('archives an expired exam before starting a different test from the dashboard', async () => {
    const user = userEvent.setup()
    const attempt = createExamAttempt(questions, { now: Date.now() - 45 * 60 * 1_000 })
    saveActiveAttempt(localStorage, attempt)

    render(
      <MemoryRouter initialEntries={['/math']}>
        <Routes>
          <Route path="/math" element={<MathDashboardPage />} />
          <Route path="/results/:attemptId" element={<div>Результат экзамена</div>} />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('radio', { name: /Тест \(Экзамен\)/i }))
    await user.click(screen.getByRole('button', { name: /Начать тест/ }))
    expect(await screen.findByText('Результат экзамена')).toBeInTheDocument()
    expect(loadState(localStorage).history[0]).toMatchObject({ id: attempt.id, status: 'completed', finishedAt: attempt.endsAt })
    expect(loadState(localStorage).activeAttempt).toBeNull()
  })
})

describe('theme preference', () => {
  it('toggles between light and dark and persists the choice', async () => {
    localStorage.clear()
    render(<ThemeProvider><ThemeToggle /></ThemeProvider>)

    const button = screen.getByRole('button', { name: 'Включить тёмную тему' })
    expect(button).toHaveClass('min-w-11')
    await userEvent.setup().click(button)

    expect(document.documentElement).toHaveClass('dark')
    expect(JSON.parse(localStorage.getItem('exam-prep:state:v1') ?? '{}').theme).toBe('dark')
    expect(screen.getByRole('button', { name: 'Включить светлую тему' })).toBeInTheDocument()
  })
})
