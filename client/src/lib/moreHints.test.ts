import { describe, expect, it } from 'vitest'
import { moreHints } from './moreHints'

const month = {
  bankBalanceCents: 40_000,
  savingsCents: 10_000,
  monthCapCents: 90_000 as number | null,
  budgets: [],
  summary: { incomeCents: 210_000, expenseCents: 84_000, leftCents: 126_000 },
}
const money = (cents: number) => String(cents)
const goal = (targetCents: number) => ({
  id: String(targetCents),
  name: 'Goal',
  targetCents,
})

describe('moreHints', () => {
  it('says what is left of the month cap, or how far over it is', () => {
    expect(moreHints(month, [], money).budgets).toEqual({
      key: 'budgetsLeft',
      values: { amount: '6000' },
    })
    expect(
      moreHints({ ...month, monthCapCents: 80_000 }, [], money).budgets,
    ).toEqual({ key: 'budgetsOver', values: { amount: '4000' } })
  })

  it('counts category caps when there is no month cap', () => {
    const open = { ...month, monthCapCents: null }
    const cap = { id: 'b', category: 'FOOD' as const, amountCents: 1 }
    expect(moreHints(open, [], money).budgets.key).toBe('budgetsNone')
    expect(
      moreHints({ ...open, budgets: [cap] }, [], money).budgets,
    ).toEqual({ key: 'budgetsCount', values: { count: 1 } })
  })

  it('compares goals with cash and savings', () => {
    expect(moreHints(month, [], money).wealth.values).toEqual({
      amount: '50000',
    })
    expect(moreHints(month, [], money).goals.key).toBe('goalsNone')
    expect(moreHints(month, [goal(100_000)], money).goals).toEqual({
      key: 'goalsOne',
      values: { pct: 50 },
    })
    expect(
      moreHints(month, [goal(100_000), goal(50_000)], money).goals,
    ).toEqual({ key: 'goalsMany', values: { total: 2, covered: 1 } })
  })
})
