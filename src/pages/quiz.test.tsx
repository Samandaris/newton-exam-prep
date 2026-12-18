import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createExamAttempt, createTopicAttempt, createTrainerAttempt } from '../domain/attempts'
import { loadState, saveActiveAttempt } from '../domain/storage'
import { chemistryQuestions, geodesyQuestions, questions } from '../data/questions'
import { getHintPresentation } from '../domain/hint-policy'
import { QuizPage } from './QuizPage'

function renderQuiz(attemptId: string) {
  return render(
    <MemoryRouter initialEntries={[`/quiz/${attemptId}`]}>
      <Routes>
        <Route path="/quiz/:attemptId" element={<QuizPage />} />
        <Route path="/results/:attemptId" element={<div>Результат сохранён</div>} />
        <Route path="*" element={<div>Страница недоступна</div>} />
      </Routes>
    </MemoryRouter>,
  )
}

function topicAttempt() {
  const attempt = createTopicAttempt(questions, 'Математический анализ', { limit: 10 })
  saveActiveAttempt(localStorage, attempt)
  return attempt
}

describe('shared quiz runner', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.useRealTimers())

  it('navigates freely, changes answers, and saves the original answer index', async () => {
    const user = userEvent.setup()
    const attempt = topicAttempt()
    renderQuiz(attempt.id)

    await user.click(screen.getByRole('button', { name: 'Перейти к заданию 3' }))
    await user.click(screen.getByRole('button', { name: /Выбрать вариант A/ }))
    expect(screen.getByRole('button', { name: /Выбрать вариант A/ })).toHaveAccessibleName(/^Выбрать вариант A: .+/)
    const questionId = attempt.questionIds[2]
    await user.click(screen.getByRole('button', { name: 'Перейти к заданию 2' }))
    expect(screen.getByRole('button', { name: 'Перейти к заданию 3' })).toHaveAttribute('data-state', 'answered')
    expect(screen.queryByText('Правильный ответ', { exact: true })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Перейти к заданию 3' }))
    await user.click(screen.getByRole('button', { name: /Выбрать вариант B/ }))
    const saved = loadState(localStorage).activeAttempt!
    expect(saved.answers[questionId]).toBe(saved.optionOrders[questionId][1])
    expect(screen.getByRole('button', { name: /Выбрать вариант B/ })).toHaveAttribute('aria-pressed', 'true')
  })

  it('runs chemistry with its own bank, Unicode formulas, and isolated saved answers', async () => {
    const user = userEvent.setup()
    const chemistryQuestion = chemistryQuestions.find((question) => question.id === 'CHEM-001')!
    const attempt = createTopicAttempt([chemistryQuestion], chemistryQuestion.topic, { limit: 1, random: () => 0, subject: 'chemistry' })
    saveActiveAttempt(localStorage, attempt, 'chemistry')
    renderQuiz(attempt.id)

    expect(screen.getByText(chemistryQuestion.question)).toBeInTheDocument()
    expect(screen.getByText('H₂O')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Подсказка' }))
    expect(screen.getByText(chemistryQuestion.hint)).toBeInTheDocument()

    const correctLetter = String.fromCharCode(65 + attempt.optionOrders[chemistryQuestion.id].indexOf(chemistryQuestion.correct_index))
    await user.click(screen.getByRole('button', { name: new RegExp(`Выбрать вариант ${correctLetter}`) }))
    expect(loadState(localStorage, 'chemistry').activeAttempt?.answers[chemistryQuestion.id]).toBe(chemistryQuestion.correct_index)
    expect(loadState(localStorage, 'math').activeAttempt).toBeNull()
  })

  it('runs GEO-120 with exactly three choices and persists changed answers in geodesy progress', async () => {
    const user = userEvent.setup()
    const geodesyQuestion = geodesyQuestions.find((question) => question.id === 'GEO-120')!
    const attempt = createTopicAttempt([geodesyQuestion], geodesyQuestion.topic, { limit: 1, random: () => 0, subject: 'geodesy' })
    saveActiveAttempt(localStorage, attempt, 'geodesy')
    renderQuiz(attempt.id)

    expect(screen.getByText(geodesyQuestion.question)).toBeInTheDocument()
    const answerButtons = screen.getAllByRole('button', { name: /Выбрать вариант/ })
    expect(answerButtons).toHaveLength(3)
    await user.click(screen.getByRole('button', { name: /Выбрать вариант A/ }))
    expect(loadState(localStorage, 'geodesy').activeAttempt?.answers[geodesyQuestion.id]).toBe(attempt.optionOrders[geodesyQuestion.id][0])
    await user.click(screen.getByRole('button', { name: /Выбрать вариант B/ }))
    expect(loadState(localStorage, 'geodesy').activeAttempt?.answers[geodesyQuestion.id]).toBe(attempt.optionOrders[geodesyQuestion.id][1])

    await user.click(screen.getByRole('button', { name: 'Подсказка' }))
    expect(screen.getByText(geodesyQuestion.hint)).toBeInTheDocument()
    expect(loadState(localStorage, 'geodesy').activeAttempt?.hintsUsed).toEqual([geodesyQuestion.id])
    expect(loadState(localStorage, 'math').activeAttempt).toBeNull()
    expect(loadState(localStorage, 'chemistry').activeAttempt).toBeNull()
  })

  it('opens and hides a hint while counting that question only once', async () => {
    const user = userEvent.setup()
    const attempt = topicAttempt()
    renderQuiz(attempt.id)

    await user.click(screen.getByRole('button', { name: 'Подсказка' }))
    expect(screen.getByRole('region', { name: 'Подсказка' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Подсказка', level: 3 })).toBeInTheDocument()
    const currentQuestion = questions.find((question) => question.id === attempt.questionIds[0])!
    if (getHintPresentation(currentQuestion).formula) {
      expect(screen.getByRole('heading', { name: 'Формула', level: 3 })).toBeInTheDocument()
    } else {
      expect(screen.queryByRole('heading', { name: 'Формула', level: 3 })).not.toBeInTheDocument()
    }
    await user.click(screen.getByRole('button', { name: 'Скрыть подсказку' }))
    await user.click(screen.getByRole('button', { name: 'Подсказка' }))

    expect(loadState(localStorage).activeAttempt?.hintsUsed).toEqual([attempt.questionIds[0]])
  })

  it('shows the applicable formula for calculation-type questions', async () => {
    const user = userEvent.setup()
    const calculation = questions.find((question) => question.type === 'calculation')!
    const attempt = createTopicAttempt([calculation], calculation.topic, { limit: 1 })
    saveActiveAttempt(localStorage, attempt)
    renderQuiz(attempt.id)

    await user.click(screen.getByRole('button', { name: 'Подсказка' }))
    expect(screen.getByRole('heading', { name: 'Формула', level: 3 })).toBeInTheDocument()
  })

  it('keeps mobile navigation buttons aligned, evenly sized, and grouped at the right', () => {
    const attempt = topicAttempt()
    const { container } = renderQuiz(attempt.id)
    const footer = container.querySelector('.quiz-mobile-footer')!
    const buttons = [...footer.querySelectorAll('button')]
    const actions = footer.querySelector('.quiz-mobile-actions')!

    expect(buttons.map((button) => button.textContent?.replace(/\s+/g, ' ').trim())).toEqual(['Назад', 'Завершить тест', 'Далее'])
    expect(footer.firstElementChild).toBe(buttons[0])
    expect([...actions.querySelectorAll('button')]).toEqual([buttons[1], buttons[2]])
    for (const button of buttons) {
      expect(button).toHaveClass('h-11', 'inline-flex', 'items-center', 'justify-center', 'px-1')
    }
    expect([...footer.querySelectorAll('svg')].map((icon) => icon.getAttribute('width'))).toEqual(['18', '18'])
  })

  it('changes the mobile primary action to «К завершению» on the last question', () => {
    const source = questions[0]
    const attempt = createTopicAttempt([source], source.topic, { limit: 1 })
    saveActiveAttempt(localStorage, attempt)
    renderQuiz(attempt.id)

    expect(screen.getByRole('button', { name: 'К завершению' })).toHaveClass('h-11')
    expect(screen.queryByRole('button', { name: 'Далее' })).not.toBeInTheDocument()
  })

  it('confirms early finish with the unanswered count and stores one result', async () => {
    const user = userEvent.setup()
    const attempt = topicAttempt()
    renderQuiz(attempt.id)

    await user.click(screen.getByRole('button', { name: 'Завершить тест' }))
    expect(screen.getByText('Неотвеченных вопросов: 10')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Продолжить тест' }))

    await user.click(screen.getByRole('button', { name: /Выбрать вариант A/ }))
    await user.click(screen.getByRole('button', { name: 'Завершить тест' }))
    expect(screen.getByText('Неотвеченных вопросов: 9')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Завершить сейчас' }))

    expect(screen.getByText('Результат сохранён')).toBeInTheDocument()
    await waitFor(() => expect(loadState(localStorage).history).toHaveLength(1))
    expect(loadState(localStorage).activeAttempt).toBeNull()
  })

  it('restores the selected answer and current question after remount', async () => {
    const user = userEvent.setup()
    const attempt = topicAttempt()
    const first = renderQuiz(attempt.id)
    await user.click(screen.getByRole('button', { name: /Выбрать вариант A/ }))
    await user.click(screen.getByRole('button', { name: 'Перейти к заданию 2' }))
    first.unmount()

    renderQuiz(attempt.id)
    expect(screen.getByRole('heading', { name: 'Задание 2' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Перейти к заданию 1' }))
    expect(screen.getByRole('button', { name: /Выбрать вариант A/ })).toHaveAttribute('aria-pressed', 'true')
  })

  it('automatically completes an exam that expired while the page was closed', async () => {
    const attempt = createExamAttempt(questions, { now: Date.now() - 45 * 60 * 1_000 })
    saveActiveAttempt(localStorage, attempt)
    renderQuiz(attempt.id)

    expect(await screen.findByText('Результат сохранён')).toBeInTheDocument()
    await waitFor(() => expect(loadState(localStorage).history).toHaveLength(1))
    expect(loadState(localStorage).history[0].finishedAt).toBeGreaterThanOrEqual(attempt.endsAt!)
  })

  it('blocks an answer click after the exam deadline even before the next clock tick', async () => {
    vi.useFakeTimers()
    const attempt = createExamAttempt(questions, { now: Date.now() })
    saveActiveAttempt(localStorage, attempt)
    renderQuiz(attempt.id)

    vi.setSystemTime(attempt.endsAt! + 1)
    fireEvent.click(screen.getByRole('button', { name: /Выбрать вариант A/ }))

    expect(screen.getByText('Результат сохранён')).toBeInTheDocument()
    const completed = loadState(localStorage).history[0]
    expect(completed.finishedAt).toBe(attempt.endsAt)
    expect(completed.answers).toEqual(attempt.answers)
  })

  it('keeps the timed attempt open when saving completion fails and allows retry', async () => {
    const user = userEvent.setup()
    const attempt = topicAttempt()
    renderQuiz(attempt.id)
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('quota', 'QuotaExceededError') })

    await user.click(screen.getByRole('button', { name: 'Завершить тест' }))
    await user.click(screen.getByRole('button', { name: 'Завершить сейчас' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Не удалось сохранить результат')
    expect(loadState(localStorage).activeAttempt?.id).toBe(attempt.id)
    expect(loadState(localStorage).history).toHaveLength(0)

    setItem.mockRestore()
    await user.click(screen.getByRole('button', { name: 'Повторить сохранение' }))
    expect(screen.getByText('Результат сохранён')).toBeInTheDocument()
    expect(loadState(localStorage).history).toHaveLength(1)
  })

  it('runs trainer mode without timer, reveals correct answer immediately, and toggles solution panel', async () => {
    const user = userEvent.setup()
    const attempt = createTrainerAttempt(questions, { random: () => 0 })
    saveActiveAttempt(localStorage, attempt)
    renderQuiz(attempt.id)

    expect(screen.queryByLabelText(/Осталось/)).not.toBeInTheDocument()
    expect(screen.getAllByText('Тренажёр').length).toBeGreaterThanOrEqual(1)

    const currentQuestion = questions.find((question) => question.id === attempt.questionIds[0])!
    const correctDisplayIndex = attempt.optionOrders[currentQuestion.id].indexOf(currentQuestion.correct_index)
    const correctLetter = String.fromCharCode(65 + correctDisplayIndex)
    const correctButton = screen.getByRole('button', { name: new RegExp(`Выбрать вариант ${correctLetter}`) })
    expect(correctButton).toHaveAttribute('data-correct', 'true')
    expect(correctButton).toHaveClass('border-emerald-500')

    const solutionBtn = screen.getByRole('button', { name: 'Объяснение / Решение' })
    expect(solutionBtn).toHaveAttribute('aria-expanded', 'false')
    await user.click(solutionBtn)
    expect(solutionBtn).toHaveAttribute('aria-expanded', 'true')
    const region = screen.getByRole('region', { name: 'Объяснение и решение задания' })
    const solutionPrefix = currentQuestion.solution.split('$')[0].trim()
    expect(region.textContent).toContain(solutionPrefix)

    await user.click(solutionBtn)
    expect(screen.queryByRole('region', { name: 'Объяснение и решение задания' })).not.toBeInTheDocument()

    await user.click(solutionBtn)
    expect(screen.getByRole('region', { name: 'Объяснение и решение задания' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Перейти к заданию 2' }))
    expect(screen.queryByRole('region', { name: 'Объяснение и решение задания' })).not.toBeInTheDocument()
  })

  it('applies changes from two open tabs to the latest saved attempt and ignores a stale tab after completion', async () => {
    const user = userEvent.setup()
    const attempt = createTopicAttempt(questions, 'Математический анализ', { limit: 10 })
    saveActiveAttempt(localStorage, attempt)
    const firstTab = renderQuiz(attempt.id)
    const secondTab = renderQuiz(attempt.id)

    await user.click(within(firstTab.container).getByRole('button', { name: /Выбрать вариант A/ }))
    await user.click(within(secondTab.container).getByRole('button', { name: 'Перейти к заданию 2' }))
    expect(loadState(localStorage).activeAttempt).toMatchObject({ currentIndex: 1, answers: { [attempt.questionIds[0]]: expect.any(Number) } })

    await user.click(within(firstTab.container).getByRole('button', { name: 'Завершить тест' }))
    await user.click(within(firstTab.container).getByRole('button', { name: 'Завершить сейчас' }))
    expect(screen.getByText('Результат сохранён')).toBeInTheDocument()

    const afterFinish = loadState(localStorage)
    await user.click(within(secondTab.container).getByRole('button', { name: /Выбрать вариант A/ }))
    expect(loadState(localStorage)).toEqual(afterFinish)
    expect(loadState(localStorage).activeAttempt).toBeNull()
    expect(loadState(localStorage).history).toHaveLength(1)
  })
})
