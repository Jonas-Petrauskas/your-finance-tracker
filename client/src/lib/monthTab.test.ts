import { describe, expect, it } from 'vitest'
import { resolveMonthTab } from './monthTab'

describe('resolveMonthTab', () => {
  it('maps old Plan and Bills tabs to Scheduled bills', () => {
    expect(resolveMonthTab('plan')).toBe('scheduled')
    expect(resolveMonthTab('bills')).toBe('scheduled')
  })

  it('keeps current tabs and falls back to overview', () => {
    expect(resolveMonthTab('transactions')).toBe('transactions')
    expect(resolveMonthTab('scheduled')).toBe('scheduled')
    expect(resolveMonthTab('budgets')).toBe('budgets')
    expect(resolveMonthTab(null)).toBe('overview')
    expect(resolveMonthTab('unknown')).toBe('overview')
  })
})
