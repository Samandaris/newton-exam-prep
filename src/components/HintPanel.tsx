import { Lightbulb } from 'lucide-react'
import { useLanguage } from '../state/useLanguage'
import { MathContent } from './MathContent'

interface HintPanelProps {
  hint: string
  formula?: string
  open: boolean
  onToggle: () => void
}

export function HintPanel({ hint, formula, open, onToggle }: HintPanelProps) {
  const { t } = useLanguage()

  return (
    <div className="mt-5">
      <button
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] px-4 text-sm font-semibold text-[var(--ink)] transition hover:border-amber-300 hover:bg-amber-50 dark:hover:border-amber-800 dark:hover:bg-amber-950/40"
        type="button"
        aria-expanded={open}
        onClick={onToggle}
      >
        <Lightbulb size={17} className="text-amber-600 dark:text-amber-300" aria-hidden="true" />
        {open ? t.hintPanel.hide : t.hintPanel.show}
      </button>
      {open && (
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100" role="region" aria-label={t.hintPanel.regionAria}>
          {formula && <div className="mb-3 border-b border-amber-200/80 pb-3 dark:border-amber-900/80"><h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-200">{t.hintPanel.formula}</h3><MathContent content={formula} /></div>}
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-200">{t.hintPanel.hintHeading}</h3>
          <MathContent content={hint} />
        </div>
      )}
    </div>
  )
}
