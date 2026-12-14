import { GEODESY_TOPICS } from '../domain/topics'
import { geodesyQuestions } from '../data/questions'
import { SubjectDashboardPage } from './SubjectDashboardPage'

export function GeodesyDashboardPage() {
  return <SubjectDashboardPage
    subject="geodesy"
    title="Геодезия"
    description="180 проверенных заданий в шести категориях. Подготовься к экзамену или выбери отдельную тему."
    historyPath="/geodesy/history"
    questions={geodesyQuestions}
    topics={GEODESY_TOPICS}
  />
}
