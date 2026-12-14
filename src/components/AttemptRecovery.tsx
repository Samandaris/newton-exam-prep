import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { isAttemptExpired } from '../domain/attempts'
import { completeAttempt, loadActiveAttempt } from '../domain/storage'
import type { Subject } from '../domain/types'

export function AttemptRecovery() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const recoverExpiredAttempt = () => {
      const routeAttemptId = location.pathname.match(/^\/quiz\/([^/]+)/)?.[1]
      const chemistryRouteAttempt = routeAttemptId
        ? loadActiveAttempt(window.localStorage, 'chemistry')?.id === routeAttemptId
        : false
      const geodesyRouteAttempt = routeAttemptId
        ? loadActiveAttempt(window.localStorage, 'geodesy')?.id === routeAttemptId
        : false
      const currentSubject: Subject = location.pathname.startsWith('/chemistry') || chemistryRouteAttempt
        ? 'chemistry'
        : location.pathname.startsWith('/geodesy') || geodesyRouteAttempt ? 'geodesy' : 'math'
      for (const subject of ['math', 'chemistry', 'geodesy'] satisfies Subject[]) {
        const attempt = loadActiveAttempt(window.localStorage, subject)
        if (!attempt || !isAttemptExpired(attempt)) continue
        const next = completeAttempt(window.localStorage, {
          ...attempt,
          status: 'completed',
          finishedAt: attempt.endsAt ?? Date.now(),
        }, subject)
        if (subject !== currentSubject) continue
        if (!next.history.some((item) => item.id === attempt.id)) {
          navigate(`/quiz/${attempt.id}`, { replace: true })
          return
        }
        navigate(`/results/${attempt.id}`, { replace: true })
        return
      }
    }

    recoverExpiredAttempt()
    const timer = window.setInterval(recoverExpiredAttempt, 1_000)
    window.addEventListener('focus', recoverExpiredAttempt)
    window.addEventListener('pageshow', recoverExpiredAttempt)
    document.addEventListener('visibilitychange', recoverExpiredAttempt)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', recoverExpiredAttempt)
      window.removeEventListener('pageshow', recoverExpiredAttempt)
      document.removeEventListener('visibilitychange', recoverExpiredAttempt)
    }
  }, [location.pathname, navigate])

  return null
}
