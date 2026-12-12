import { CHEMISTRY_TOPICS } from '../domain/topics'
import { chemistryQuestions } from '../data/questions'
import { SubjectDashboardPage } from './SubjectDashboardPage'

export function ChemistryDashboardPage() {
  return <SubjectDashboardPage
    subject="chemistry"
    title="Химия"
    description="171 задание в шести тематических категориях. Решай задачи и разбирай химические реакции."
    historyPath="/chemistry/history"
    questions={chemistryQuestions}
    topics={CHEMISTRY_TOPICS}
  />
}
