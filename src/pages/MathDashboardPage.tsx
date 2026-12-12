import { MATH_TOPICS } from '../domain/topics'
import { questions } from '../data/questions'
import { SubjectDashboardPage } from './SubjectDashboardPage'

export function MathDashboardPage() {
  return <SubjectDashboardPage
    subject="math"
    title="Математика"
    description="Проверь знания на пробном экзамене или выбери тему для короткой тренировки."
    historyPath="/history"
    questions={questions}
    topics={MATH_TOPICS}
  />
}
