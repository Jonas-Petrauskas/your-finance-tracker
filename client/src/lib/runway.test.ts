import { describe, expect, it } from 'vitest'
import { clampBillingDay, computeRunway, daysInMonth } from './runway'
import type { RecurringItem } from './types'

function item(partial: Partial<RecurringItem> & Pick<RecurringItem, 'id' | 'name'>): RecurringItem {
  return {
    monthId: 'm1',
    amountCents: 1000,
    direction: 'EXPENSE',
    category: 'BILL',
    billingDay: 10,
    notes: null,
    active: true,
    paid: false,
    oneOff: false,
    ...partial,
  }
}

describe('daysInMonth / clampBillingDay', () => {
  it('handles February and clamps day 31', () => {
    expect(daysInMonth(2026, 2)).toBe(28)
    expect(clampBillingDay(31, 2026, 2)).toBe(28)
    expect(clampBillingDay(15, 2026, 3)).toBe(15)
  })
})

describe('computeRunway', () => {
  it('computes remaining days and unpaid expenses for the current month', () => {
    const today = new Date(2026, 2, 10) // March 10, 2026
    const stats = computeRunway(
      2026,
      3,
      31_000,
      [
        item({ id: '1', name: 'Rent', amountCents: 10_000, paid: false }),
        item({ id: '2', name: 'Paid bill', amountCents: 5_000, paid: true }),
        item({ id: '3', name: 'Inactive', amountCents: 5_000, active: false }),
      ],
      today,
    )

    expect(stats.daysInMonth).toBe(31)
    expect(stats.daysRemaining).toBe(22) // 31 - 10 + 1
    expect(stats.unpaidExpenseCents).toBe(10_000)
    expect(stats.dailyBudgetCents).toBe(Math.floor(31_000 / 22))
    expect(stats.weeklyBudgetCents).toBe(stats.dailyBudgetCents * 7)
  })
})
