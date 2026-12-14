import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { createTopicAttempt, setAnswer } from '../domain/attempts'
import { completeAttempt, loadState, saveActiveAttempt } from '../domain/storage'
import { chemistryQuestions, chemistryQuestionsById, geodesyQuestionsById, questions, questionsById } from '../data/questions'
import { ResultsPage } from './ResultsPage'

function completedAttempt(allCorrect = false) {
  const base = createTopicAttempt(questions, 'Комплексные числа', { limit: 3 })
  const first = questionsById.get(base.questionIds[0])!
  const second = questionsById.get(base.questionIds[1])!
  const third = questionsById.get(base.questionIds[2])!
  let attempt = setAnswer(base, first.id, first.correct_index)
  attempt = setAnswer(attempt, second.id, allCorrect ? second.correct_index : (second.correct_index + 1) % 4)
  if (allCorrect) attempt = setAnswer(attempt, third.id, third.correct_index)
  return { ...attempt, status: 'completed' as const, finishedAt: attempt.startedAt + 125_000 }
}

function renderResults(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/results/${id}`]}>
      <Routes>
        <Route path="/results/:attemptId" element={<ResultsPage />} />
        <Route path="/quiz/:attemptId" element={<div>Повтор начат</div>} />
        <Route path="/math" element={<div>Новый тест</div>} />
        <Route path="/chemistry" element={<div>Новый тест по химии</div>} />
        <Route path="/chemistry/history" element={<div>История химии</div>} />
        <Route path="/geodesy" element={<div>Новый тест по геодезии</div>} />
        <Route path="/geodesy/history" element={<div>История геодезии</div>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('results and review', () => {
  beforeEach(() => localStorage.clear())

  it('shows the score, counts, elapsed time and review filters', async () => {
    const user = userEvent.setup()
    const attempt = completedAttempt()
    completeAttempt(localStorage, attempt)
    renderResults(attempt.id)

    expect(screen.getByRole('heading', { name: 'Результат теста' })).toBeInTheDocument()
    expect(screen.getByText('33,3')).toBeInTheDocument()
    expect(screen.getByText('Правильные')).toBeInTheDocument()
    expect(screen.getAllByText('Ошибки', { exact: true }).length).toBeGreaterThan(1)
    expect(screen.getAllByText('Пропуски', { exact: true }).length).toBeGreaterThan(1)
    expect(screen.getByText(/Время: 02:05/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Разбор заданий' })).toBeInTheDocument()

    const filterGroup = screen.getByRole('group', { name: 'Фильтры заданий' })
    expect(within(filterGroup).getByRole('button', { name: 'Ошибки' })).toHaveClass('min-h-11')
    expect(within(filterGroup).getByRole('button', { name: 'Все' })).toHaveClass('min-w-11')
    await user.click(within(filterGroup).getByRole('button', { name: 'Ошибки' }))
    expect(screen.getAllByRole('button', { name: /Разбор задания/ })).toHaveLength(1)
    await user.click(within(filterGroup).getByRole('button', { name: 'Пропуски' }))
    expect(screen.getAllByRole('button', { name: /Разбор задания/ })).toHaveLength(1)
    await user.click(within(filterGroup).getByRole('button', { name: 'Все' }))
    expect(screen.getAllByRole('button', { name: /Разбор задания/ })).toHaveLength(3)
  })

  it('reviews chemistry answers with the chemistry key and opens only chemistry history', async () => {
    const user = userEvent.setup()
    const question = chemistryQuestionsById.get('CHEM-059')!
    const base = createTopicAttempt([question], question.topic, { limit: 1, subject: 'chemistry' })
    const completed = { ...setAnswer(base, question.id, question.correct_index), status: 'completed' as const, finishedAt: base.startedAt + 5_000 }
    completeAttempt(localStorage, completed, 'chemistry')

    renderResults(completed.id)
    expect(screen.getByText('100')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Разбор задания 1/ }))
    expect(screen.getByText('Чему равен заряд комплексного иона [Fe(CN)₆], если степень окисления Fe равна +3?')).toBeInTheDocument()
    expect(screen.getAllByText('−3', { exact: true }).length).toBeGreaterThan(0)
    expect(screen.getByText(/заряд комплекса равен \+3−6=−3/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'История тестов' })).toHaveAttribute('href', '/chemistry/history')
    expect(screen.getByRole('link', { name: /Новый тест/ })).toHaveAttribute('href', '/chemistry')
    expect(loadState(localStorage, 'math').history).toHaveLength(0)
  })

  it('scores and retries geodesy errors using the three-option question key and its own history', async () => {
    const user = userEvent.setup()
    const question = geodesyQuestionsById.get('GEO-120')!
    const base = createTopicAttempt([question], question.topic, { limit: 1, subject: 'geodesy' })
    const wrongIndex = (question.correct_index + 1) % question.options.length
    const completed = { ...setAnswer(base, question.id, wrongIndex), status: 'completed' as const, finishedAt: base.startedAt + 5_000 }
    completeAttempt(localStorage, completed, 'geodesy')

    renderResults(completed.id)
    expect(screen.getByRole('img', { name: 'Итоговый балл 0 из 100' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Разбор задания 1/ }))
    expect(screen.getByText(question.question)).toBeInTheDocument()
    expect(screen.getAllByText(question.options[question.correct_index]).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'История тестов' })).toHaveAttribute('href', '/geodesy/history')
    expect(screen.getByRole('link', { name: /Новый тест/ })).toHaveAttribute('href', '/geodesy')

    await user.click(screen.getByRole('button', { name: 'Повторить ошибки' }))
    expect(await screen.findByText('Повтор начат')).toBeInTheDocument()
    const retry = loadState(localStorage, 'geodesy').activeAttempt!
    expect(retry.questionIds).toEqual([question.id])
    expect(retry.optionOrders[question.id]).toHaveLength(3)
    expect(loadState(localStorage, 'math').history).toHaveLength(0)
    expect(loadState(localStorage, 'chemistry').history).toHaveLength(0)
  })

  it('repeats chemistry mistakes in chemistry storage while leaving math history intact', async () => {
    const user = userEvent.setup()
    const [first, second] = chemistryQuestions.filter((question) => question.topic === chemistryQuestions[0].topic).slice(0, 2)
    const base = createTopicAttempt([first, second], first.topic, { limit: 2, subject: 'chemistry' })
    const completed = {
      ...base,
      answers: { [first.id]: (first.correct_index + 1) % 4, [second.id]: null },
      status: 'completed' as const,
      finishedAt: base.startedAt + 1_000,
    }
    completeAttempt(localStorage, completed, 'chemistry')

    renderResults(completed.id)
    await user.click(screen.getByRole('button', { name: 'Повторить ошибки' }))
    expect(await screen.findByText('Повтор начат')).toBeInTheDocument()
    expect(loadState(localStorage, 'chemistry').activeAttempt).toMatchObject({ subject: 'chemistry' })
    expect(new Set(loadState(localStorage, 'chemistry').activeAttempt!.questionIds)).toEqual(new Set([first.id, second.id]))
    expect(loadState(localStorage, 'math')).toMatchObject({ activeAttempt: null, history: [] })
  })

  it('opens independent review cards with the prompt, all options, answer, formula and solution', async () => {
    const user = userEvent.setup()
    const attempt = completedAttempt()
    completeAttempt(localStorage, attempt)
    renderResults(attempt.id)

    const firstReview = screen.getByRole('button', { name: /Разбор задания 1/ })
    await user.click(firstReview)
    const review = firstReview.parentElement!
    expect(within(review).getByText('Формула')).toBeInTheDocument()
    expect(within(review).getByText('Решение')).toBeInTheDocument()
    expect(within(review).getByRole('heading', { name: 'Ваш ответ' })).toBeInTheDocument()
    expect(within(review).getByRole('heading', { name: 'Правильный ответ' })).toBeInTheDocument()
  })

  it('repeats only incorrect and skipped questions and hides retry when everything is correct', async () => {
    const user = userEvent.setup()
    const attempt = completedAttempt()
    completeAttempt(localStorage, attempt)
    renderResults(attempt.id)

    await user.click(screen.getByRole('button', { name: 'Повторить ошибки' }))
    expect(await screen.findByText('Повтор начат')).toBeInTheDocument()
    const retry = loadState(localStorage).activeAttempt!
    expect(retry.questionIds).toHaveLength(2)
    expect(retry.questionIds).toContain(attempt.questionIds[1])
    expect(retry.questionIds).toContain(attempt.questionIds[2])
    expect(retry.endsAt).toBeNull()
    expect(retry.questionIds.every((id) => retry.optionOrders[id].slice().sort().join('') === '0123')).toBe(true)

    localStorage.clear()
    const perfect = completedAttempt(true)
    completeAttempt(localStorage, perfect)
    renderResults(perfect.id)
    expect(screen.queryByRole('button', { name: 'Повторить ошибки' })).not.toBeInTheDocument()
  })

  it('keeps an unfinished attempt until the learner explicitly replaces it with a retry', async () => {
    const user = userEvent.setup()
    const completed = completedAttempt()
    completeAttempt(localStorage, completed)
    const active = createTopicAttempt(questions, 'Математический анализ', { limit: 2 })
    saveActiveAttempt(localStorage, active)
    const firstView = renderResults(completed.id)

    await user.click(screen.getByRole('button', { name: 'Повторить ошибки' }))
    expect(screen.getByRole('dialog', { name: 'Есть незавершённый тест' })).toBeInTheDocument()
    expect(loadState(localStorage).activeAttempt?.id).toBe(active.id)
    await user.click(screen.getByRole('button', { name: 'Продолжить текущий тест' }))
    expect(await screen.findByText('Повтор начат')).toBeInTheDocument()
    expect(loadState(localStorage).activeAttempt?.id).toBe(active.id)

    firstView.unmount()
    renderResults(completed.id)
    await user.click(screen.getByRole('button', { name: 'Повторить ошибки' }))
    await user.click(screen.getByRole('button', { name: 'Начать повтор ошибок' }))
    expect(await screen.findByText('Повтор начат')).toBeInTheDocument()
    expect(loadState(localStorage).activeAttempt?.id).not.toBe(active.id)
    expect(loadState(localStorage).history).toHaveLength(1)
  })
})
