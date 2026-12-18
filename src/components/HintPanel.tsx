import { BookOpenText, ChevronDown, Lightbulb } from 'lucide-react'
import { useLanguage } from '../state/useLanguage'
import { MathContent } from './MathContent'

interface HintPanelProps {
  hint: string
  formula?: string
  open: boolean
  onToggle: () => void
  solution?: string
  solutionFormula?: string
  solutionOpen?: boolean
  onToggleSolution?: () => void
}

export function HintPanel({
  hint,
  formula,
  open,
  onToggle,
  solution,
  solutionFormula,
  solutionOpen = false,
  onToggleSolution,
}: HintPanelProps) {
  const { t } = useLanguage()
  const hasSolutionFormula = Boolean(
    solutionFormula && solutionFormula.trim() !== '' && solutionFormula.trim() !== '—',
  )

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] px-4 text-sm font-semibold text-[var(--ink)] transition hover:border-amber-300 hover:bg-amber-50 dark:hover:border-amber-800 dark:hover:bg-amber-950/40"
          type="button"
          aria-expanded={open}
          onClick={onToggle}
        >
          <Lightbulb size={17} className="text-amber-600 dark:text-amber-300" aria-hidden="true" />
          {open ? t.hintPanel.hide : t.hintPanel.show}
        </button>

        {solution !== undefined && onToggleSolution && (
          <button
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition ${
              solutionOpen
                ? 'border-blue-400 bg-blue-50/70 text-blue-900 dark:border-blue-700 dark:bg-blue-950/45 dark:text-blue-100'
                : 'border-[var(--line)] text-[var(--ink)] hover:border-blue-300 hover:bg-blue-50 dark:hover:border-blue-800 dark:hover:bg-blue-950/40'
            }`}
            type="button"
            aria-expanded={Boolean(solutionOpen)}
            onClick={onToggleSolution}
          >
            <BookOpenText size={17} className="text-blue-600 dark:text-blue-300" aria-hidden="true" />
            {t.quiz.solutionToggle}
            <ChevronDown
              size={16}
              className={`transition-transform ${solutionOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {open && (
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100" role="region" aria-label={t.hintPanel.regionAria}>
          {formula && <div className="mb-3 border-b border-amber-200/80 pb-3 dark:border-amber-900/80"><h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-200">{t.hintPanel.formula}</h3><MathContent content={formula} /></div>}
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-200">{t.hintPanel.hintHeading}</h3>
          <MathContent content={hint} />
        </div>
      )}

      {solutionOpen && solution && (
        <div
          className="trainer-solution-panel mt-3 rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-sm leading-6 text-slate-900 dark:border-blue-900 dark:bg-blue-950/30 dark:text-slate-100"
          role="region"
          aria-label={t.quiz.solutionRegionAria}
        >
          {hasSolutionFormula && solutionFormula && (
            <div className="mb-3 border-b border-blue-200/80 pb-3 dark:border-blue-900/80">
              <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-800 dark:text-blue-200">
                {t.quiz.solutionFormulaHeading}
              </h3>
              <MathContent content={solutionFormula} />
            </div>
          )}
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-800 dark:text-blue-200">
            {t.quiz.solutionHeading}
          </h3>
          <MathContent content={solution} />
        </div>
      )}
    </div>
  )
}
