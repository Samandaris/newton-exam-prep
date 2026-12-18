import { ChevronRight } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { loadState } from '../domain/storage'
import type { Subject } from '../domain/types'
import { getSubjectName } from '../i18n/format'
import { useLanguage } from '../state/useLanguage'
import { LanguageToggle } from './LanguageToggle'
import { ThemeToggle } from './ThemeToggle'

export function AppShell() {
  const { language, t } = useLanguage()
  const location = useLocation()
  const attemptId = location.pathname.match(/^\/(?:quiz|results)\/([^/]+)/)?.[1]
  const attemptSubject = attemptId
    ? (['math', 'chemistry', 'geodesy'] as Subject[]).find((subject) => {
      const state = loadState(window.localStorage, subject)
      return state.activeAttempt?.id === attemptId || state.history.some((attempt) => attempt.id === attemptId)
    })
    : undefined
  const activeSubject: Subject | null = location.pathname.startsWith('/chemistry')
    ? 'chemistry'
    : location.pathname.startsWith('/geodesy')
      ? 'geodesy'
      : location.pathname.startsWith('/math') || location.pathname.startsWith('/history') || attemptSubject === 'math'
        ? 'math'
        : attemptSubject ?? null
  const sectionSubject = activeSubject ? getSubjectName(activeSubject, language) : null

  return (
    <div className="app-shell flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur">
        <div className="page-container flex h-[68px] items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link aria-label={t.shell.home} className="flex min-h-11 items-center gap-2 rounded-xl pr-1" to="/">
              <img className="size-9 shrink-0 rounded-xl object-contain" src="/newton-512.png" alt="" aria-hidden="true" />
              <span className="text-base font-semibold tracking-tight">NEWTON</span>
            </Link>
            {sectionSubject && (
              <span className="hidden items-center gap-1 text-sm text-[var(--muted)] sm:flex" aria-label={`${t.shell.sectionPrefix} ${sectionSubject}`}>
                <ChevronRight size={15} aria-hidden="true" /> {sectionSubject}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <Outlet />
      <footer className="page-container relative z-[1] mt-auto border-t border-[var(--line)] py-6 text-center text-xs text-[var(--muted)]">
        {t.shell.footer}
      </footer>
    </div>
  )
}
