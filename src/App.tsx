import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { AppShell } from './components/AppShell'
import { AttemptRecovery } from './components/AttemptRecovery'
import { HomePage } from './pages/HomePage'
import { LanguageProvider } from './state/LanguageProvider'
import { ThemeProvider } from './state/ThemeProvider'
import { useLanguage } from './state/useLanguage'
import { WebAnalytics } from './components/WebAnalytics'

const MathDashboardPage = lazy(() => import('./pages/MathDashboardPage').then((module) => ({ default: module.MathDashboardPage })))
const ChemistryDashboardPage = lazy(() => import('./pages/ChemistryDashboardPage').then((module) => ({ default: module.ChemistryDashboardPage })))
const GeodesyDashboardPage = lazy(() => import('./pages/GeodesyDashboardPage').then((module) => ({ default: module.GeodesyDashboardPage })))
const QuizPage = lazy(() => import('./pages/QuizPage').then((module) => ({ default: module.QuizPage })))
const ResultsPage = lazy(() => import('./pages/ResultsPage').then((module) => ({ default: module.ResultsPage })))
const HistoryPage = lazy(() => import('./pages/HistoryPage').then((module) => ({ default: module.HistoryPage })))

function KeyedQuizPage() {
  const { attemptId } = useParams()
  return <QuizPage key={attemptId} />
}

function PageLoading() {
  const { t } = useLanguage()
  return <main className="page-container py-12 text-center text-sm text-[var(--muted)]" aria-busy="true">{t.app.openingSection}</main>
}

export default function App() {
  return (
    <BrowserRouter>
      <WebAnalytics />
      <LanguageProvider>
        <ThemeProvider>
          <AttemptRecovery />
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/math" element={<Suspense fallback={<PageLoading />}><MathDashboardPage /></Suspense>} />
              <Route path="/chemistry" element={<Suspense fallback={<PageLoading />}><ChemistryDashboardPage /></Suspense>} />
              <Route path="/geodesy" element={<Suspense fallback={<PageLoading />}><GeodesyDashboardPage /></Suspense>} />
              <Route path="/quiz/:attemptId" element={<Suspense fallback={<PageLoading />}><KeyedQuizPage /></Suspense>} />
              <Route path="/results/:attemptId" element={<Suspense fallback={<PageLoading />}><ResultsPage /></Suspense>} />
              <Route path="/history" element={<Suspense fallback={<PageLoading />}><HistoryPage subject="math" /></Suspense>} />
              <Route path="/chemistry/history" element={<Suspense fallback={<PageLoading />}><HistoryPage subject="chemistry" /></Suspense>} />
              <Route path="/geodesy/history" element={<Suspense fallback={<PageLoading />}><HistoryPage subject="geodesy" /></Suspense>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </ThemeProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}
