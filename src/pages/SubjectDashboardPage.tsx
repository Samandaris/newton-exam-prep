import { useEffect, useState } from 'react'
import { ArrowRight, Clock3, GraduationCap, History, RotateCcw, ShieldCheck, Timer } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { QuizSubjectBackdrop } from '../components/QuizSubjectBackdrop'
import { loadQuestionsForSubject } from '../data/questions'
import { createExamAttempt, createTopicAttempt, createTrainerAttempt, isAttemptExpired } from '../domain/attempts'
import { clearActiveAttempt, completeAttempt, loadActiveAttempt, saveActiveAttempt } from '../domain/storage'
import type { Attempt, Question, Subject } from '../domain/types'
import type { TopicDefinition } from '../domain/topics'
import { getAttemptTitle } from '../i18n/format'
import { useLanguage } from '../state/useLanguage'

interface SubjectDashboardPageProps {
  subject: Subject
  title: string
  description: string
  historyPath: string
  questions: Question[]
  topics: TopicDefinition[]
}

type DashboardStorageError = 'saveNew' | 'saveExpired' | null
type PendingLaunch = { kind: 'exam' } | { kind: 'trainer' } | { kind: 'topic'; topic: string }

export function SubjectDashboardPage({
  subject,
  title,
  description,
  historyPath,
  questions,
  topics,
}: SubjectDashboardPageProps) {
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const [activeAttempt, setActiveAttempt] = useState<Attempt | null>(() => loadActiveAttempt(window.localStorage, subject))
  const [examMode, setExamMode] = useState<'exam' | 'trainer'>('trainer')
  const [pendingLaunch, setPendingLaunch] = useState<PendingLaunch | null>(null)
  const [storageError, setStorageError] = useState<DashboardStorageError>(null)

  useEffect(() => {
    if (language === 'kz') {
      void loadQuestionsForSubject(subject, 'kz').catch(() => {})
    }
  }, [language, subject])

  const launch = (target: PendingLaunch) => {
    const options = { subject }
    const attempt = target.kind === 'exam'
      ? createExamAttempt(questions, options)
      : target.kind === 'trainer'
        ? createTrainerAttempt(questions, options)
        : createTopicAttempt(questions, target.topic, options)
    if (!saveActiveAttempt(window.localStorage, attempt, subject)) {
      setStorageError('saveNew')
      setActiveAttempt(loadActiveAttempt(window.localStorage, subject))
      return
    }
    setStorageError(null)
    setActiveAttempt(attempt)
    setPendingLaunch(null)
    navigate(`/quiz/${attempt.id}`)
  }

  const requestStart = (target: PendingLaunch) => {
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
        setStorageError('saveExpired')
      }
      setActiveAttempt(loadActiveAttempt(window.localStorage, subject))
      return
    }
    if (active) {
      setActiveAttempt(active)
      setPendingLaunch(target)
      return
    }
    launch(target)
  }

  return (
    <div className="relative isolate flex-1 overflow-x-clip">
      <QuizSubjectBackdrop subject={subject} />
      <main className="page-container relative z-[1] py-6 sm:py-9">
      <div className="mb-5 flex items-center gap-2 text-sm text-[var(--muted)]">
        <Link className="inline-flex min-h-11 items-center hover:text-blue-700 dark:hover:text-blue-300" to="/">{t.dashboards.homeCrumb}</Link>
        <span aria-hidden="true">/</span><span className="font-medium text-[var(--ink)]">{title}</span>
      </div>

      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">{t.dashboards.subjectEyebrow}</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">{description}</p>
        </div>
        <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-sm font-medium hover:border-blue-300" to={historyPath}>
          <History size={16} aria-hidden="true" /> {t.dashboards.historyLink}
        </Link>
      </div>

      {activeAttempt && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-900 dark:bg-blue-950/50">
          <div className="flex items-center gap-2 text-sm font-medium text-blue-900 dark:text-blue-100">
            <RotateCcw size={17} aria-hidden="true" /> {t.dashboards.unfinishedPrefix} {getAttemptTitle(activeAttempt, language)}
          </div>
          <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400" to={`/quiz/${activeAttempt.id}`}>
            {t.dashboards.continueBtn} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      )}

      {storageError && <p className="mb-5 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/50 dark:text-red-100" role="alert">{t.dashboards.storageErrors[storageError]}</p>}

      <section className="surface mb-5 rounded-2xl p-5 sm:p-6" aria-labelledby="exam-heading">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              <ShieldCheck size={23} aria-hidden="true" />
            </span>
            <div>
              <h2 id="exam-heading" className="text-xl font-semibold">{t.dashboards.examHeading}</h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-[var(--muted)]">{t.dashboards.examDescription}</p>
            </div>
          </div>
          <button
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
            type="button"
            onClick={() => requestStart({ kind: examMode })}
          >
            {examMode === 'trainer' ? t.dashboards.startTrainer : t.dashboards.startTest}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 sm:pl-16">
          <p id="exam-mode-label" className="mb-2.5 text-sm font-semibold text-[var(--ink)]">
            {t.dashboards.modeLabel}
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2" role="radiogroup" aria-labelledby="exam-mode-label">
            <button
              type="button"
              role="radio"
              aria-checked={examMode === 'exam'}
              onClick={() => setExamMode('exam')}
              className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                examMode === 'exam'
                  ? 'border-blue-500 bg-blue-50/70 ring-1 ring-blue-500/40 dark:border-blue-500 dark:bg-blue-950/45 dark:ring-blue-500/35'
                  : 'border-[var(--line)] bg-[var(--surface-soft)]/70 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg ${
                examMode === 'exam'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/70 dark:text-blue-200'
                  : 'bg-[var(--surface)] text-[var(--muted)]'
              }`}>
                <Timer size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[var(--ink)]">{t.dashboards.modeExamTitle}</span>
                <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{t.dashboards.modeExamDescription}</span>
              </span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={examMode === 'trainer'}
              onClick={() => setExamMode('trainer')}
              className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                examMode === 'trainer'
                  ? 'border-blue-500 bg-blue-50/70 ring-1 ring-blue-500/40 dark:border-blue-500 dark:bg-blue-950/45 dark:ring-blue-500/35'
                  : 'border-[var(--line)] bg-[var(--surface-soft)]/70 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg ${
                examMode === 'trainer'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/70 dark:text-blue-200'
                  : 'bg-[var(--surface)] text-[var(--muted)]'
              }`}>
                <GraduationCap size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--ink)]">{t.dashboards.modeTrainerTitle}</span>
                  <span className="rounded-md bg-blue-600 px-2 py-0.5 text-[11px] font-semibold text-white dark:bg-blue-500">
                    {t.dashboards.modeTrainerBadge}
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{t.dashboards.modeTrainerDescription}</span>
              </span>
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-[var(--muted)] sm:pl-16">
          <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1.5">{t.dashboards.examCount}</span>
          {examMode === 'exam' ? (
            <>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-soft)] px-3 py-1.5">
                <Clock3 size={13} aria-hidden="true" /> {t.dashboards.examDuration}
              </span>
              <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1.5">
                {subject === 'geodesy' ? t.dashboards.optionsRangeGeodesy : t.dashboards.optionsFixed4}
              </span>
            </>
          ) : (
            <>
              <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1.5">{t.dashboards.trainerNoTimer}</span>
              <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1.5">{t.dashboards.trainerAnswersTag}</span>
            </>
          )}
        </div>
      </section>

      <section className="surface rounded-2xl p-5 sm:p-6" aria-labelledby="topics-heading">
        <div className="mb-4">
          <h2 id="topics-heading" className="text-xl font-semibold">{t.dashboards.topicsHeading}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">{subject === 'geodesy' ? t.dashboards.topicRuleGeodesy : t.dashboards.topicRuleDefault}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {topics.map((topic) => (
            <button key={topic.id} className="soft-surface group flex min-h-[90px] items-center justify-between gap-3 rounded-xl p-4 text-left transition hover:border-blue-300 hover:bg-blue-50 dark:hover:border-blue-800 dark:hover:bg-blue-950/40" type="button" onClick={() => requestStart({ kind: 'topic', topic: topic.storedTopic })}>
              <span>
                <span className="block text-sm font-semibold">{topic.label}</span>
                <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{topic.description}</span>
                {subject === 'chemistry' && <span className="mt-2 block text-xs font-medium text-blue-700 dark:text-blue-300">{topic.questionCount} {t.dashboards.chemistryAvailableSuffix}</span>}
                {subject === 'geodesy' && <span className="mt-2 block text-xs font-medium text-blue-700 dark:text-blue-300">{topic.questionCount} {t.dashboards.geodesyInBankSuffix} · {t.dashboards.geodesyUpToPrefix} {Math.min(10, topic.questionCount ?? 10)} {t.dashboards.geodesyInTestSuffix}</span>}
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--surface)] text-blue-700 dark:text-blue-300">
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {pendingLaunch !== null && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingLaunch(null) }}>
          <section className="surface w-full max-w-md rounded-2xl p-5" role="dialog" aria-modal="true" aria-labelledby="replace-title">
            <h2 id="replace-title" className="text-lg font-semibold">{t.dashboards.replaceTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{t.dashboards.replaceBody}</p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button className="min-h-11 rounded-xl border border-[var(--line)] px-4 text-sm font-medium" type="button" onClick={() => setPendingLaunch(null)}>{t.dashboards.stayInCurrent}</button>
              <Link className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--line)] px-4 text-sm font-medium" to={`/quiz/${activeAttempt?.id}`} onClick={() => setPendingLaunch(null)}>{t.dashboards.continueBtn}</Link>
              <button className="min-h-11 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700" type="button" onClick={() => {
                if (activeAttempt) clearActiveAttempt(window.localStorage, activeAttempt.id, subject)
                launch(pendingLaunch)
              }}>{t.dashboards.startNewTest}</button>
            </div>
          </section>
        </div>
      )}
      </main>
    </div>
  )
}
