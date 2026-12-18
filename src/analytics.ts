import { track } from '@vercel/analytics'
import type { Attempt } from './domain/types'

export function trackAttemptCompleted(attempt: Pick<Attempt, 'subject' | 'mode'>): void {
  if (!import.meta.env.PROD || import.meta.env.VITE_VERCEL_CUSTOM_EVENTS_ENABLED !== 'true') return
  try {
    track('Test completed', { subject: attempt.subject, mode: attempt.mode })
  } catch {
    // Analytics must never interrupt saving a result.
  }
}
