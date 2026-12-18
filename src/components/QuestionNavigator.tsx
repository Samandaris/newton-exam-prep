import type { Attempt } from '../domain/types'
import { useLanguage } from '../state/useLanguage'

interface QuestionNavigatorProps {
  attempt: Attempt
  onNavigate: (index: number) => void
  compact?: boolean
}

export function QuestionNavigator({ attempt, onNavigate, compact = false }: QuestionNavigatorProps) {
  const { t } = useLanguage()

  return (
    <nav aria-label={compact ? t.navigator.compactAria : t.navigator.defaultAria}>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-4">
        {attempt.questionIds.map((id, index) => {
          const current = index === attempt.currentIndex
          const answered = attempt.answers[id] !== null && attempt.answers[id] !== undefined
          const state = current ? 'current' : answered ? 'answered' : 'unanswered'
          const base = 'grid size-11 place-items-center rounded-xl text-sm font-semibold transition'
          const color = current
            ? 'bg-blue-600 text-white shadow-sm dark:bg-blue-500'
            : answered
              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'

          return (
            <button
              key={id}
              className={`${base} ${color}`}
              type="button"
              aria-label={`${compact ? t.navigator.mobilePrefix : ''}${t.navigator.goToQuestion} ${index + 1}`}
              aria-current={current ? 'step' : undefined}
              data-state={state}
              onClick={() => onNavigate(index)}
            >
              {index + 1}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
