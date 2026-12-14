import { useState } from 'react'
import { ArrowRight, Clock3, History, RotateCcw, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { createExamAttempt, createTopicAttempt, isAttemptExpired } from '../domain/attempts'
import { clearActiveAttempt, completeAttempt, loadActiveAttempt, saveActiveAttempt } from '../domain/storage'
import type { Attempt, Question, Subject } from '../domain/types'
import type { TopicDefinition } from '../domain/topics'

interface SubjectDashboardPageProps {
  subject: Subject
  title: string
  description: string
  historyPath: string
  questions: Question[]
  topics: TopicDefinition[]
}

export function SubjectDashboardPage({
  subject,
  title,
  description,
  historyPath,
  questions,
  topics,
}: SubjectDashboardPageProps) {
  const navigate = useNavigate()
  const [activeAttempt, setActiveAttempt] = useState<Attempt | null>(() => loadActiveAttempt(window.localStorage, subject))
  const [pendingTopic, setPendingTopic] = useState<string | null | undefined>(undefined)
  const [storageError, setStorageError] = useState<string | null>(null)

  const launch = (topic: string | null) => {
    const options = { subject }
    const attempt = topic === null
      ? createExamAttempt(questions, options)
      : createTopicAttempt(questions, topic, options)
    if (!saveActiveAttempt(window.localStorage, attempt, subject)) {
      setStorageError('Не удалось сохранить новую попытку. Проверьте доступное место в хранилище браузера.')
      setActiveAttempt(loadActiveAttempt(window.localStorage, subject))
      return
    }
    setStorageError(null)
    setActiveAttempt(attempt)
    setPendingTopic(undefined)
    navigate(`/quiz/${attempt.id}`)
  }

  const requestStart = (topic: string | null) => {
    const active = loadActiveAttempt(window.localStorage, subject)
    if (active && isAttemptExpired(active)) {
      const result = completeAttempt(window.localStorage, {
        ...active,
        status: 'completed',
        finishedAt: active.endsAt ?? Date.now(),
      }, subject)
      if (result.history.some((item) => item.id === active.id)) {
        navigate(`/results/${active.id}`)
      } else {
        setStorageError('Не удалось сохранить результат завершившегося экзамена. Освободите место в хранилище браузера.')
      }
      setActiveAttempt(loadActiveAttempt(window.localStorage, subject))
      return
    }
    if (active) {
      setActiveAttempt(active)
      setPendingTopic(topic)
      return
    }
    launch(topic)
  }

  return (
    <main className="page-container py-6 sm:py-9">
      <div className="mb-5 flex items-center gap-2 text-sm text-[var(--muted)]">
        <Link className="inline-flex min-h-11 items-center hover:text-blue-700 dark:hover:text-blue-300" to="/">Главная</Link>
        <span aria-hidden="true">/</span><span className="font-medium text-[var(--ink)]">{title}</span>
      </div>

      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Предмет</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">{description}</p>
        </div>
        <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-sm font-medium hover:border-blue-300" to={historyPath}>
          <History size={16} aria-hidden="true" /> История тестов
        </Link>
      </div>

      {activeAttempt && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-900 dark:bg-blue-950/50">
          <div className="flex items-center gap-2 text-sm font-medium text-blue-900 dark:text-blue-100">
            <RotateCcw size={17} aria-hidden="true" /> Есть незавершённый тест: {activeAttempt.title}
          </div>
          <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400" to={`/quiz/${activeAttempt.id}`}>
            Продолжить <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      )}

      {storageError && <p className="mb-5 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/50 dark:text-red-100" role="alert">{storageError}</p>}

      <section className="surface mb-5 rounded-2xl p-5 sm:p-6" aria-labelledby="exam-heading">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              <ShieldCheck size={23} aria-hidden="true" />
            </span>
            <div>
              <h2 id="exam-heading" className="text-xl font-semibold">Пробный экзамен</h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-[var(--muted)]">Полная тренировка в экзаменационном формате со случайными заданиями из всей базы.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-[var(--muted)]">
                <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1.5">30 заданий</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-soft)] px-3 py-1.5"><Clock3 size={13} /> 45 минут</span>
                <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1.5">{subject === 'geodesy' ? '3–4 варианта ответа' : '4 варианта ответа'}</span>
              </div>
            </div>
          </div>
          <button className="min-h-11 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400" type="button" onClick={() => requestStart(null)}>
            Начать тест
          </button>
        </div>
      </section>

      <section className="surface rounded-2xl p-5 sm:p-6" aria-labelledby="topics-heading">
        <div className="mb-4">
          <h2 id="topics-heading" className="text-xl font-semibold">Тесты по темам</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{subject === 'geodesy' ? 'До 10 заданий без таймера' : '10 заданий без таймера'}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {topics.map((topic) => (
            <button key={topic.id} className="soft-surface group flex min-h-[90px] items-center justify-between gap-3 rounded-xl p-4 text-left transition hover:border-blue-300 hover:bg-blue-50 dark:hover:border-blue-800 dark:hover:bg-blue-950/40" type="button" onClick={() => requestStart(topic.label)}>
              <span>
                <span className="block text-sm font-semibold">{topic.label}</span>
                <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{topic.description}</span>
                {subject === 'chemistry' && <span className="mt-2 block text-xs font-medium text-blue-700 dark:text-blue-300">{topic.questionCount} заданий доступно</span>}
                {subject === 'geodesy' && <span className="mt-2 block text-xs font-medium text-blue-700 dark:text-blue-300">{topic.questionCount} в базе · до {Math.min(10, topic.questionCount ?? 10)} в тесте</span>}
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--surface)] text-blue-700 dark:text-blue-300">
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {pendingTopic !== undefined && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingTopic(undefined) }}>
          <section className="surface w-full max-w-md rounded-2xl p-5" role="dialog" aria-modal="true" aria-labelledby="replace-title">
            <h2 id="replace-title" className="text-lg font-semibold">Есть незавершённый тест</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Можно вернуться к нему или завершить без результата и начать другой тест.</p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button className="min-h-11 rounded-xl border border-[var(--line)] px-4 text-sm font-medium" type="button" onClick={() => setPendingTopic(undefined)}>Остаться в текущем</button>
              <Link className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--line)] px-4 text-sm font-medium" to={`/quiz/${activeAttempt?.id}`} onClick={() => setPendingTopic(undefined)}>Продолжить</Link>
              <button className="min-h-11 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700" type="button" onClick={() => {
                if (activeAttempt) clearActiveAttempt(window.localStorage, activeAttempt.id, subject)
                launch(pendingTopic)
              }}>Начать новый тест</button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
