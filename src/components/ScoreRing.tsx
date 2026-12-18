import { getLocale } from '../i18n/format'
import { useLanguage } from '../state/useLanguage'

export function ScoreRing({ score }: { score: number }) {
  const { language, t } = useLanguage()
  const radius = 48
  const circumference = 2 * Math.PI * radius
  const dash = (score / 100) * circumference
  const formattedScore = score.toLocaleString(getLocale(language))

  return (
    <div className="relative grid size-36 shrink-0 place-items-center" role="img" aria-label={`${t.scoreRing.ariaPrefix} ${formattedScore} ${t.scoreRing.outOf100}`}>
      <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
        <circle cx="56" cy="56" r={radius} fill="none" stroke="var(--line)" strokeWidth="9" />
        <circle cx="56" cy="56" r={radius} fill="none" stroke="var(--blue)" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${dash} ${circumference}`} />
      </svg>
      <div className="text-center">
        <div className="text-3xl font-bold tracking-tight">{formattedScore}</div>
        <div className="text-xs text-[var(--muted)]">{t.scoreRing.outOf100}</div>
      </div>
    </div>
  )
}
