import { ArrowLeft, ArrowRight, Clock3, GraduationCap, History } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getQuestionMapForSubject } from '../data/questions'
import { gradeAttempt } from '../domain/attempts'
import { loadState } from '../domain/storage'
import { getDisplayTopic } from '../domain/topics'
import type { Language, Subject } from '../domain/types'
import { getLocale, getSubjectBackLabel, getSubjectName } from '../i18n/format'
import { useLanguage } from '../state/useLanguage'

function formatElapsed(milliseconds: number): string {
  const seconds = Math.floor(milliseconds / 1_000)
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}

const KZ_SHORT_MONTHS = ['қаң.', 'ақп.', 'нау.', 'сәу.', 'мам.', 'мау.', 'шіл.', 'там.', 'қыр.', 'қаз.', 'қар.', 'жел.']

function formatDate(timestamp: number, language: Language): string {
  const date = new Date(timestamp)
  if (language === 'kz') {
    const day = date.getDate()
    const month = KZ_SHORT_MONTHS[date.getMonth()]
    const year = date.getFullYear()
    const hh = String(date.getHours()).padStart(2, '0')
    const mm = String(date.getMinutes()).padStart(2, '0')
    return `${day} ${month} ${year} ж., ${hh}:${mm}`
  }
  return new Intl.DateTimeFormat(getLocale(language), { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date)
}

export function HistoryPage({ subject = 'math' }: { subject?: Subject }) {
  const { language, t } = useLanguage()
  const history = loadState(window.localStorage, subject).history
  const title = getSubjectName(subject, language)
  const backLabel = getSubjectBackLabel(subject, language)
  const subjectPath = subject === 'chemistry' ? '/chemistry' : subject === 'geodesy' ? '/geodesy' : '/math'
  const questionsById = getQuestionMapForSubject(subject)

  return (
    <main className="page-container py-5 sm:py-8">
      <Link to={subjectPath} className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-[var(--muted)] hover:text-blue-700 dark:hover:text-blue-300"><ArrowLeft size={16} aria-hidden="true" /> {backLabel}</Link>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div><p className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">{title}</p><h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{t.history.heading}</h1></div>
        <span className="hidden size-11 place-items-center rounded-xl bg-[var(--surface)] text-blue-700 dark:text-blue-300 sm:grid"><History size={20} aria-hidden="true" /></span>
      </div>

      {history.length === 0 ? (
        <section className="surface rounded-2xl p-6 text-center sm:p-10">
          <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[var(--surface-soft)] text-blue-700 dark:text-blue-300"><History size={22} aria-hidden="true" /></div>
          <h2 className="mt-4 text-lg font-semibold">{t.history.emptyTitle}</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">{t.history.emptyBody}</p>
          <Link className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700" to={subjectPath}>{backLabel} <ArrowRight size={15} aria-hidden="true" /></Link>
        </section>
      ) : (
        <section className="space-y-3" aria-label={t.history.listAria}>
          {history.map((attempt) => {
            const summary = gradeAttempt(attempt, questionsById)
            const correctText = language === 'kz'
              ? `${summary.total} ${t.history.correctOfMiddle} ${summary.correct} ${t.history.correctSuffix}`
              : `${summary.correct} ${t.history.correctOfMiddle} ${summary.total} ${t.history.correctSuffix}`
            return (
              <article className="surface flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5" key={attempt.id}>
                <div className="min-w-0">
                  <p className="text-xs text-[var(--muted)]">{formatDate(attempt.finishedAt ?? attempt.startedAt, language)}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-base font-semibold">
                      {attempt.mode === 'exam' || attempt.mode === 'trainer'
                        ? t.history.modes.exam
                        : attempt.mode === 'retry'
                          ? t.history.modes.retry
                          : t.history.modes.topic}
                    </h2>
                    {attempt.mode === 'trainer' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                        <GraduationCap size={12} aria-hidden="true" />
                        {t.history.modes.trainer}
                      </span>
                    )}
                  </div>
                  {attempt.topic && <p className="mt-1 text-xs text-[var(--muted)]">{t.history.topicPrefix} {getDisplayTopic(attempt.topic, language)}</p>}
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
                    <span>{summary.score.toLocaleString(getLocale(language))} {t.history.pointsSuffix}</span>
                    <span>{correctText}</span>
                    <span className="inline-flex items-center gap-1"><Clock3 size={13} aria-hidden="true" />{formatElapsed(summary.elapsedMs)}</span>
                  </div>
                </div>
                <Link className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--line)] px-4 text-sm font-semibold hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300" to={`/results/${attempt.id}`} aria-label={t.history.openReview}>{t.history.openReview} <ArrowRight size={15} aria-hidden="true" /></Link>
              </article>
            )
          })}
        </section>
      )}
    </main>
  )
}
