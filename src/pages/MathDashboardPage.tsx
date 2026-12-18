import { getTopicsForSubject } from '../domain/topics'
import { questions } from '../data/questions'
import { useLanguage } from '../state/useLanguage'
import { SubjectDashboardPage } from './SubjectDashboardPage'

export function MathDashboardPage() {
  const { language, t } = useLanguage()

  return <SubjectDashboardPage
    subject="math"
    title={t.subjects.math}
    description={t.dashboards.mathDescription}
    historyPath="/history"
    questions={questions}
    topics={getTopicsForSubject('math', language)}
  />
}
