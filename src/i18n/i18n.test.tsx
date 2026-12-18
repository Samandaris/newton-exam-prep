import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { AppShell } from '../components/AppShell'
import { questions, questionsById } from '../data/questions'
import mathKzRaw from '../data/questions-kz.json'
import { createTopicAttempt, setAnswer } from '../domain/attempts'
import { getHintPresentation } from '../domain/hint-policy'
import { completeAttempt, LANGUAGE_STORAGE_KEY } from '../domain/storage'
import type { Question } from '../domain/types'
import { HistoryPage } from '../pages/HistoryPage'
import { HomePage } from '../pages/HomePage'
import { ResultsPage } from '../pages/ResultsPage'
import { LanguageProvider } from '../state/LanguageProvider'
import { ThemeProvider } from '../state/ThemeProvider'

const mathKzById = new Map((mathKzRaw as Question[]).map((item) => [item.id, item]))

function renderWithProviders(initialEntries: string[]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <LanguageProvider>
        <ThemeProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/history" element={<HistoryPage subject="math" />} />
              <Route path="/results/:attemptId" element={<ResultsPage />} />
            </Route>
          </Routes>
        </ThemeProvider>
      </LanguageProvider>
    </MemoryRouter>,
  )
}

describe('RU / KZ localization', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'ru'
    document.title = ''
  })

  it('defaults to Russian, switches to Kazakh without reload, persists across remount, and switches back', async () => {
    const user = userEvent.setup()
    const first = renderWithProviders(['/'])

    expect(document.documentElement.lang).toBe('ru')
    expect(document.title).toBe('NEWTON — Подготовка к экзаменам')
    expect(screen.getByText('Готовься к экзаменам в своём темпе')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Казахский язык' }))

    expect(document.documentElement.lang).toBe('kk')
    expect(document.title).toBe('NEWTON — Емтихандарға дайындық')
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('kz')
    expect(screen.getByText('Емтихандарға өз қарқыныңызда дайындалыңыз')).toBeInTheDocument()
    expect(screen.getByText('Ағылшын тілі')).toBeInTheDocument()
    expect(screen.getByText('Жақында')).toBeInTheDocument()

    first.unmount()

    renderWithProviders(['/'])
    expect(document.documentElement.lang).toBe('kk')
    expect(screen.getByText('Емтихандарға өз қарқыныңызда дайындалыңыз')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Орыс тілі' }))
    expect(document.documentElement.lang).toBe('ru')
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('ru')
    expect(screen.getByText('Готовься к экзаменам в своём темпе')).toBeInTheDocument()
  })

  it('renders pre-existing Russian attempts in Kazakh on HistoryPage and loads Kazakh questions on ResultsPage', async () => {
    const user = userEvent.setup()
    const base = createTopicAttempt(questions, 'Интегралы', { limit: 2, now: new Date('2026-12-10T09:30:00').getTime() })
    const firstQ = questionsById.get(base.questionIds[0])!
    const completed = {
      ...setAnswer(base, firstQ.id, firstQ.correct_index),
      status: 'completed' as const,
      finishedAt: base.startedAt + 60_000,
    }
    completeAttempt(localStorage, completed)
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'kz')

    renderWithProviders(['/history'])

    expect(screen.getByRole('heading', { name: 'Тесттер тарихы' })).toBeInTheDocument()
    expect(screen.getByText('Тақырыптық тест')).toBeInTheDocument()
    expect(screen.getByText('Тақырып: Интегралдар')).toBeInTheDocument()
    expect(screen.getByText(/10 жел\. 2026 ж\./)).toBeInTheDocument()
    expect(screen.queryByText(/\bM12\b/)).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Талдауды ашу' }))

    expect(await screen.findByRole('heading', { name: 'Тест нәтижесі' })).toBeInTheDocument()
    expect(screen.getByText('Интегралдар')).toBeInTheDocument()

    const reviewBtn = screen.getByRole('button', { name: /Тапсырманы талдау 1/ })
    await user.click(reviewBtn)

    const kzQuestion = mathKzById.get(firstQ.id)!
    const card = reviewBtn.parentElement!
    expect(within(card).getByText('Шешімі')).toBeInTheDocument()
    const prosePrefix = kzQuestion.solution.split('$')[0].trim()
    expect(card.textContent).toContain(prosePrefix)
    expect(card.textContent).toContain(kzQuestion.subtopic)
  })

  it('returns Kazakh safe-family and zero-leak fallback hints when language is kz', () => {
    const math016 = questionsById.get('MATH-016')!
    const safeHint = getHintPresentation(math016, false, 'kz')
    expect(safeHint.hint).toContain('вектор')
    expect(safeHint.hint).not.toContain('нөлдік')

    const syntheticLeak: Question = {
      ...math016,
      id: 'SYNTH-ZERO',
      parent_id: null,
      options: ['Нөлдік вектор', 'Бірлік вектор', 'Базис', 'Ранг'],
      correct_index: 0,
      hint: 'Бұл нөлдік вектор болады.',
    }
    const leaked = getHintPresentation(syntheticLeak, false, 'kz')
    expect(leaked.hint).toBe('Жауапты бірден есептеуге көшпей, сәйкес ережені анықтап, оны есептің шартына қолданыңыз.')
  })
})
