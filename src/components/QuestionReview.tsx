import { useState } from 'react'
import { ChevronDown, CircleCheck, CircleX, Minus } from 'lucide-react'
import { MathContent } from './MathContent'
import { getDisplayTopic } from '../domain/topics'
import type { Attempt, Question } from '../domain/types'
import { useLanguage } from '../state/useLanguage'

export type ReviewStatus = 'correct' | 'incorrect' | 'skipped'

export function QuestionReview({ attempt, question, number }: { attempt: Attempt; question: Question; number: number }) {
  const { language, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const selected = attempt.answers[question.id]
  const status: ReviewStatus = selected == null ? 'skipped' : selected === question.correct_index ? 'correct' : 'incorrect'
  const stateColors = {
    correct: 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/25',
    incorrect: 'border-red-200 bg-red-50/60 dark:border-red-900 dark:bg-red-950/20',
    skipped: 'border-[var(--line)] bg-[var(--surface)]',
  }
  const statusCopy = t.review.status

  return (
    <article className={`overflow-hidden rounded-2xl border ${stateColors[status]}`}>
      <button
        className="flex min-h-[60px] w-full items-center gap-3 px-4 py-3 text-left sm:px-5"
        type="button"
        aria-expanded={open}
        aria-label={`${t.review.ariaPrefix} ${number}: ${statusCopy[status]}`}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--surface)] text-[var(--muted)]">
          {status === 'correct' ? <CircleCheck size={18} className="text-emerald-600" aria-hidden="true" /> : status === 'incorrect' ? <CircleX size={18} className="text-red-600" aria-hidden="true" /> : <Minus size={18} aria-hidden="true" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">{t.review.questionPrefix} {number}</span>
          <span className="block truncate text-xs text-[var(--muted)]">{getDisplayTopic(question.topic, language)}{question.subtopic ? ` · ${question.subtopic}` : ''}</span>
        </span>
        <span className={`hidden shrink-0 text-xs font-semibold sm:block ${status === 'correct' ? 'text-emerald-700 dark:text-emerald-300' : status === 'incorrect' ? 'text-red-700 dark:text-red-300' : 'text-[var(--muted)]'}`}>{statusCopy[status]}</span>
        <ChevronDown className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} size={18} aria-hidden="true" />
      </button>
      {open && (
        <div className="border-t border-[var(--line)] px-4 pb-5 pt-4 sm:px-5">
          <div className="mb-5 text-sm leading-7"><MathContent content={question.question} /></div>
          <div className="space-y-2" aria-label={t.review.allOptionsAria}>
            {attempt.optionOrders[question.id].map((optionIndex, displayIndex) => {
              const isCorrect = optionIndex === question.correct_index
              const isSelected = optionIndex === selected
              const tone = isCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                : isSelected
                  ? 'border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/35 dark:text-red-100'
                  : 'border-[var(--line)] bg-[var(--surface)]'
              return (
                <div className={`flex min-h-12 items-start gap-3 rounded-xl border px-3 py-2.5 text-sm ${tone}`} key={optionIndex}>
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[var(--surface-soft)] text-xs font-bold">{String.fromCharCode(65 + displayIndex)}</span>
                  <span className="min-w-0 flex-1"><MathContent content={question.options[optionIndex]} /></span>
                  {isSelected && <span className="shrink-0 text-xs font-semibold">{t.review.yourAnswer}</span>}
                  {isCorrect && <span className="shrink-0 text-xs font-semibold">{t.review.correctBadge}</span>}
                </div>
              )
            })}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-[var(--surface)] p-3">
              <h3 className="text-xs font-semibold text-[var(--muted)]">{t.review.yourAnswer}</h3>
              <div className="mt-1 text-sm font-medium">{selected == null ? t.review.notAnswered : <MathContent content={question.options[selected]} />}</div>
            </div>
            <div className="rounded-xl bg-[var(--surface)] p-3">
              <h3 className="text-xs font-semibold text-[var(--muted)]">{t.review.correctAnswer}</h3>
              <div className="mt-1 text-sm font-medium"><MathContent content={question.options[question.correct_index]} /></div>
            </div>
          </div>
          <div className="mt-3 rounded-xl bg-[var(--surface)] p-3 sm:p-4">
            <h3 className="text-xs font-semibold text-[var(--muted)]">{t.review.formula}</h3>
            <div className="mt-2 text-sm leading-6"><MathContent content={question.formula} /></div>
          </div>
          <div className="mt-3 rounded-xl bg-[var(--surface)] p-3 sm:p-4">
            <h3 className="text-xs font-semibold text-[var(--muted)]">{t.review.solution}</h3>
            <div className="mt-2 text-sm leading-6"><MathContent content={question.solution} /></div>
          </div>
        </div>
      )}
    </article>
  )
}
