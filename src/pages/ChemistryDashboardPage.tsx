import { getTopicsForSubject } from '../domain/topics'
import { chemistryQuestions } from '../data/questions'
import { useLanguage } from '../state/useLanguage'
import { SubjectDashboardPage } from './SubjectDashboardPage'

export function ChemistryDashboardPage() {
  const { language, t } = useLanguage()

  return <SubjectDashboardPage
    subject="chemistry"
    title={t.subjects.chemistry}
    description={t.dashboards.chemistryDescription}
    historyPath="/chemistry/history"
    questions={chemistryQuestions}
    topics={getTopicsForSubject('chemistry', language)}
  />
}
