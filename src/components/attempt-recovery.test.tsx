import { act, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AttemptRecovery } from './AttemptRecovery'
import { createExamAttempt } from '../domain/attempts'
import { loadState, saveActiveAttempt } from '../domain/storage'
import { questions } from '../data/questions'

describe('expired attempt recovery on return to the site', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.useRealTimers())

  it('finalizes an expired exam even when the visitor returns to the dashboard', async () => {
    const attempt = createExamAttempt(questions, { now: Date.now() - 45 * 60 * 1_000 })
    saveActiveAttempt(localStorage, attempt)

    render(
      <MemoryRouter initialEntries={['/math']}>
        <AttemptRecovery />
        <Routes>
          <Route path="/math" element={<div>Математика</div>} />
          <Route path="/results/:attemptId" element={<div>Автоматический результат</div>} />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByText('Автоматический результат')).toBeInTheDocument()
    await waitFor(() => expect(loadState(localStorage).history).toHaveLength(1))
    expect(loadState(localStorage).history[0]).toMatchObject({
      id: attempt.id,
      status: 'completed',
      finishedAt: attempt.endsAt,
    })
    expect(loadState(localStorage).activeAttempt).toBeNull()
  })

  it('finalizes an exam when its deadline passes while the dashboard stays open', async () => {
    vi.useFakeTimers()
    const base = createExamAttempt(questions, { now: Date.now() })
    const attempt = { ...base, endsAt: Date.now() + 1_000 }
    saveActiveAttempt(localStorage, attempt)

    render(
      <MemoryRouter initialEntries={['/math']}>
        <AttemptRecovery />
        <Routes>
          <Route path="/math" element={<div>Математика</div>} />
          <Route path="/results/:attemptId" element={<div>Автоматический результат</div>} />
        </Routes>
      </MemoryRouter>,
    )

    act(() => { vi.advanceTimersByTime(1_000) })
    expect(screen.getByText('Автоматический результат')).toBeInTheDocument()
    expect(loadState(localStorage).history).toHaveLength(1)
    expect(loadState(localStorage).activeAttempt).toBeNull()
  })

  it('opens the expired attempt runner when its completion cannot be saved', async () => {
    const attempt = createExamAttempt(questions, { now: Date.now() - 45 * 60 * 1_000 })
    saveActiveAttempt(localStorage, attempt)
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('quota', 'QuotaExceededError') })

    render(
      <MemoryRouter initialEntries={['/math']}>
        <AttemptRecovery />
        <Routes>
          <Route path="/math" element={<div>Математика</div>} />
          <Route path="/quiz/:attemptId" element={<div>Экзамен доступен для повторного сохранения</div>} />
          <Route path="/results/:attemptId" element={<div>Автоматический результат</div>} />
        </Routes>
      </MemoryRouter>,
    )

    expect(await screen.findByText('Экзамен доступен для повторного сохранения')).toBeInTheDocument()
    expect(loadState(localStorage).activeAttempt?.id).toBe(attempt.id)
    expect(loadState(localStorage).history).toHaveLength(0)
    setItem.mockRestore()
  })
})
