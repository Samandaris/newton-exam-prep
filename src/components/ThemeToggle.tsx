import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../state/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const nextTheme = theme === 'light' ? 'тёмную' : 'светлую'

  return (
    <button
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--surface-soft)]"
      type="button"
      aria-label={`Включить ${nextTheme} тему`}
      title={`Включить ${nextTheme} тему`}
      onClick={toggleTheme}
    >
      {theme === 'light' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
      <span className="hidden sm:inline">{theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}</span>
    </button>
  )
}
