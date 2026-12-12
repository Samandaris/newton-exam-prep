import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { isAttemptExpired } from '../domain/attempts'
import { completeAttempt, loadActiveAttempt } from '../domain/storage'

export function AttemptRecovery() {
  const navigate = useNavigate()

  useEffect(() => {
    const recoverExpiredAttempt = () => {
      const attempt = loadActiveAttempt(window.localStorage)
      if (!attempt || !isAttemptExpired(attempt)) return
      const next = completeAttempt(window.localStorage, {
        ...attempt,
        status: 'completed',
        finishedAt: attempt.endsAt ?? Date.now(),
      })
      if (!next.history.some((item) => item.id === attempt.id)) {
        navigate(`/quiz/${attempt.id}`, { replace: true })
        return
      }
      navigate(`/results/${attempt.id}`, { replace: true })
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
  }, [navigate])

  return null
}
