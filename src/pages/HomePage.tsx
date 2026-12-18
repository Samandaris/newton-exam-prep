import { ArrowRight, History } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroScienceBackdrop } from '../components/HeroScienceBackdrop'
import { SubjectCard } from '../components/SubjectCard'
import { useLanguage } from '../state/useLanguage'

export function HomePage() {
  const { t } = useLanguage()

  const subjects = [
    { title: t.subjects.math, description: t.home.cards.math, href: '/math', available: true, icon: 'math' as const },
    { title: t.subjects.english, description: t.home.cards.english, available: false, icon: 'english' as const },
    { title: t.subjects.chemistry, description: t.home.cards.chemistry, href: '/chemistry', available: true, icon: 'chemistry' as const },
    { title: t.subjects.geodesy, description: t.home.cards.geodesy, href: '/geodesy', available: true, icon: 'geodesy' as const },
  ]

  return (
    <div className="relative isolate flex-1 overflow-x-clip">
      <HeroScienceBackdrop />
      <main className="page-container relative z-[1] py-8 sm:py-12">
        <section className="mb-8 sm:mb-10">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">NEWTON</h1>
          <p className="mt-1 text-sm font-medium text-[var(--muted)]">{t.home.subtitle}</p>
          <h2 className="mt-5 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">{t.home.heroTitle}</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">{t.home.heroDescription}</p>
        </section>
        <section aria-label={t.home.subjectsAria} className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {subjects.map((subject) => <SubjectCard key={subject.icon} {...subject} />)}
        </section>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-medium transition hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300" to="/history">
            <History size={17} aria-hidden="true" /> {t.home.historyButton}
          </Link>
          <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-blue-700 dark:text-blue-300" to="/math">
            {t.home.goToMath} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </main>
    </div>
  )
}
