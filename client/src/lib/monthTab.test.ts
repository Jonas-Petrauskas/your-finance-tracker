import { describe, expect, it } from 'vitest'
import { resolveMonthTab } from './monthTab'

describe('resolveMonthTab', () => {
  it('maps old Plan and Bills tabs to Scheduled bills', () => {
    expect(resolveMonthTab('plan')).toBe('scheduled')
    expect(resolveMonthTab('bills')).toBe('scheduled')
  })

  it('keeps current tabs and opens on Transactions otherwise', () => {
    expect(resolveMonthTab('transactions')).toBe('transactions')
    expect(resolveMonthTab('scheduled')).toBe('scheduled')
    expect(resolveMonthTab('budgets')).toBe('budgets')
    expect(resolveMonthTab(null)).toBe('transactions')
    expect(resolveMonthTab('unknown')).toBe('transactions')
    expect(resolveMonthTab('overview')).toBe('transactions')
  })
})
