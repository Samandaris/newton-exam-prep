import { ArrowRight, History } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SubjectCard } from '../components/SubjectCard'

const subjects = [
  { title: 'Математика', description: 'Пробный экзамен и тесты по пяти темам', href: '/math', available: true, icon: 'math' as const },
  { title: 'Английский язык', description: 'Грамматика, лексика и практика чтения', available: false, icon: 'english' as const },
  { title: 'Химия', description: '171 задание · 6 тематических категорий', href: '/chemistry', available: true, icon: 'chemistry' as const },
  { title: 'Геодезия', description: '180 заданий · 6 тематических категорий', href: '/geodesy', available: true, icon: 'geodesy' as const },
]

export function HomePage() {
  return (
    <main className="page-container py-8 sm:py-12">
      <section className="mb-8 sm:mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">NEWTON</h1>
        <p className="mt-1 text-sm font-medium text-[var(--muted)]">Подготовка к экзаменам</p>
        <h2 className="mt-5 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">Готовься к экзаменам в своём темпе</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">Выбери предмет и начни с практики. Прогресс и результаты сохраняются на этом устройстве.</p>
      </section>
      <section aria-label="Предметы" className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {subjects.map((subject) => <SubjectCard key={subject.title} {...subject} />)}
      </section>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-medium transition hover:border-blue-300 hover:text-blue-700 dark:hover:text-blue-300" to="/history">
          <History size={17} aria-hidden="true" /> История тестов
        </Link>
        <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-blue-700 dark:text-blue-300" to="/math">
          Перейти к математике <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}
