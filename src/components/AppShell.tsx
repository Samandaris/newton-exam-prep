import { ChevronRight } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'

export function AppShell() {
  const location = useLocation()
  const isMath = location.pathname.startsWith('/math') || location.pathname.startsWith('/quiz') || location.pathname.startsWith('/results') || location.pathname.startsWith('/history')

  return (
    <div className="app-shell flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur">
        <div className="page-container flex h-[68px] items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link aria-label="Главная" className="flex min-h-11 items-center gap-2 rounded-xl pr-1" to="/">
              <img className="size-9 shrink-0 rounded-xl object-contain" src="/newton-512.png" alt="" aria-hidden="true" />
              <span className="text-base font-semibold tracking-tight">NEWTON</span>
            </Link>
            {isMath && (
              <span className="hidden items-center gap-1 text-sm text-[var(--muted)] sm:flex" aria-label="Раздел Математика">
                <ChevronRight size={15} aria-hidden="true" /> Математика
              </span>
            )}
          </div>
          <ThemeToggle />
        </div>
      </header>
      <Outlet />
      <footer className="page-container mt-auto border-t border-[var(--line)] py-6 text-center text-xs text-[var(--muted)]">
        NEWTON · Все результаты сохраняются на этом устройстве
      </footer>
    </div>
  )
}
