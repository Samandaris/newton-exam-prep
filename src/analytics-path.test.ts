import { describe, expect, it } from 'vitest'
import { analyticsPath } from './analytics-path'

describe('analytics paths', () => {
  it('groups quiz and result pages without sending attempt IDs', () => {
    expect(analyticsPath('/quiz/abc')).toBe('/quiz')
    expect(analyticsPath('/results/xyz')).toBe('/results')
    expect(analyticsPath('/chemistry/history')).toBe('/chemistry/history')
  })
})
