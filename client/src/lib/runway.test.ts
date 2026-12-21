import { describe, expect, it } from 'vitest'
import { clampBillingDay, computeRunway, daysInMonth } from './runway'

describe('daysInMonth / clampBillingDay', () => {
  it('handles February and clamps day 31', () => {
    expect(daysInMonth(2026, 2)).toBe(28)
    expect(clampBillingDay(31, 2026, 2)).toBe(28)
    expect(clampBillingDay(15, 2026, 3)).toBe(15)
  })
})

describe('computeRunway', () => {
  it('computes remaining days and the daily amount for the current month', () => {
    const today = new Date(2026, 2, 10) // March 10, 2026
    const stats = computeRunway(2026, 3, 31_000, today)

    expect(stats.daysInMonth).toBe(31)
    expect(stats.daysRemaining).toBe(22) // 31 - 10 + 1
    expect(stats.dailyBudgetCents).toBe(Math.floor(31_000 / 22))
  })
})
