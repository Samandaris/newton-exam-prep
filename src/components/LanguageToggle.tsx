import { useLanguage } from '../state/useLanguage'

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      className="inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1"
      role="group"
      aria-label={t.languageToggle.groupLabel}
    >
      <button
        type="button"
        aria-label={t.languageToggle.ruAria}
        aria-pressed={language === 'ru'}
        onClick={() => setLanguage('ru')}
        className={`inline-flex min-h-9 items-center justify-center rounded-lg px-2.5 text-xs font-semibold transition ${
          language === 'ru'
            ? 'bg-blue-600 text-white shadow-sm dark:bg-blue-500'
            : 'text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]'
        }`}
      >
        RU
      </button>
      <button
        type="button"
        aria-label={t.languageToggle.kzAria}
        aria-pressed={language === 'kz'}
        onClick={() => setLanguage('kz')}
        className={`inline-flex min-h-9 items-center justify-center rounded-lg px-2.5 text-xs font-semibold transition ${
          language === 'kz'
            ? 'bg-blue-600 text-white shadow-sm dark:bg-blue-500'
            : 'text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]'
        }`}
      >
        KZ
      </button>
    </div>
  )
}
