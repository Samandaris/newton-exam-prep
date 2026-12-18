import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '../state/useLanguage'
import { useTheme } from '../state/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const ariaLabel = theme === 'light' ? t.themeToggle.toDarkAria : t.themeToggle.toLightAria

  return (
    <button
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--surface-soft)]"
      type="button"
      aria-label={ariaLabel}
      title={ariaLabel}
      onClick={toggleTheme}
    >
      {theme === 'light' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
      <span className="hidden sm:inline">{theme === 'light' ? t.themeToggle.darkLabel : t.themeToggle.lightLabel}</span>
    </button>
  )
}
