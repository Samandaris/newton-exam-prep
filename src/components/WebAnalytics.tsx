import { Analytics, type BeforeSend } from '@vercel/analytics/react'
import { useLocation } from 'react-router-dom'
import { analyticsPath } from '../analytics-path'

const removePrivateUrlParts: BeforeSend = (event) => {
  const url = new URL(event.url, window.location.origin)
  url.pathname = analyticsPath(url.pathname)
  url.search = ''
  url.hash = ''
  return { ...event, url: url.toString() }
}

export function WebAnalytics() {
  const { pathname } = useLocation()
  if (!import.meta.env.PROD) return null
  const path = analyticsPath(pathname)
  return <Analytics mode="production" route={path} path={path} beforeSend={removePrivateUrlParts} />
}
