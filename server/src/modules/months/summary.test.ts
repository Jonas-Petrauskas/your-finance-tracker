import { describe, expect, it } from 'vitest'
import { computeMonthSummary } from './summary.js'

describe('computeMonthSummary', () => {
  it('adds scheduled items and income/expense transactions', () => {
    expect(
      computeMonthSummary(
        [
          { amountCents: 200_000, direction: 'INCOME', active: true },
          { amountCents: 80_000, direction: 'EXPENSE', active: true },
          { amountCents: 10_000, direction: 'EXPENSE', active: false },
        ],
        [
          { amountCents: 5_000, kind: 'INCOME' },
          { amountCents: 1_200, kind: 'EXPENSE' },
        ],
      ),
    ).toEqual({
      incomeCents: 205_000,
      expenseCents: 81_200,
      leftCents: 123_800,
    })
  })

  it('ignores transfers', () => {
    expect(
      computeMonthSummary(
        [{ amountCents: 100_000, direction: 'INCOME', active: true }],
        [{ amountCents: 25_000, kind: 'TRANSFER' }],
      ),
    ).toEqual({
      incomeCents: 100_000,
      expenseCents: 0,
      leftCents: 100_000,
    })
  })
})
