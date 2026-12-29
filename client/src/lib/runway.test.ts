import { describe, expect, it } from 'vitest'
import {
  clampBillingDay,
  computeRunway,
  daysInMonth,
  defaultMonthDay,
} from './runway'

describe('daysInMonth / clampBillingDay', () => {
  it('handles February and clamps day 31', () => {
    expect(daysInMonth(2026, 2)).toBe(28)
    expect(clampBillingDay(31, 2026, 2)).toBe(28)
    expect(clampBillingDay(15, 2026, 3)).toBe(15)
  })
})

describe('defaultMonthDay', () => {
  it('uses today in the current month', () => {
    expect(defaultMonthDay(2026, 12, new Date(2026, 11, 21))).toBe(21)
  })

  it('uses the first day in another month', () => {
    expect(defaultMonthDay(2026, 11, new Date(2026, 11, 21))).toBe(1)
  })
})

describe('computeRunway', () => {
  it('computes remaining days and the daily amount for the current month', () => {
    const today = new Date(2026, 2, 10) // March 10, 2026
    const stats = computeRunway(2026, 3, 31_000, today)

    expect(stats.daysRemaining).toBe(22) // 31 - 10 + 1
    expect(stats.dailyBudgetCents).toBe(Math.floor(31_000 / 22))
  })
})
