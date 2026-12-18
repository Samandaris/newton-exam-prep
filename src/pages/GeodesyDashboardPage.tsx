import { getTopicsForSubject } from '../domain/topics'
import { geodesyQuestions } from '../data/questions'
import { useLanguage } from '../state/useLanguage'
import { SubjectDashboardPage } from './SubjectDashboardPage'

export function GeodesyDashboardPage() {
  const { language, t } = useLanguage()

  return <SubjectDashboardPage
    subject="geodesy"
    title={t.subjects.geodesy}
    description={t.dashboards.geodesyDescription}
    historyPath="/geodesy/history"
    questions={geodesyQuestions}
    topics={getTopicsForSubject('geodesy', language)}
  />
}
