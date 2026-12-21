import { describe, expect, it } from 'vitest'
import type { RecurringItem, Transaction } from './types'
import { capProgress, spentForCategory, splitCategoryCaps } from './budgetProgress'

function item(
  partial: Partial<RecurringItem> & Pick<RecurringItem, 'id' | 'amountCents'>,
): RecurringItem {
  return {
    monthId: 'm1',
    name: 'Rent',
    direction: 'EXPENSE',
    category: 'RENT',
    billingDay: 1,
    notes: null,
    active: true,
    paid: false,
    ...partial,
  }
}

function tx(
  partial: Partial<Transaction> & Pick<Transaction, 'id' | 'amountCents'>,
): Transaction {
  return {
    monthId: 'm1',
    kind: 'EXPENSE',
    name: 'Coffee',
    category: 'FOOD',
    occurredOn: 21,
    notes: null,
    label: null,
    ...partial,
  }
}

describe('capProgress', () => {
  it('reports left of cap and the used share', () => {
    expect(capProgress(16_400, 40_000)).toEqual({
      spentCents: 16_400,
      capCents: 40_000,
      leftCents: 23_600,
      usedPct: 41,
      over: false,
    })
  })

  it('caps the bar at 100 when spend is over the cap', () => {
    expect(capProgress(4_800, 4_000)).toMatchObject({
      leftCents: -800,
      usedPct: 100,
      over: true,
    })
  })
})

describe('spentForCategory', () => {
  it('counts active scheduled expenses and expense transactions', () => {
    expect(
      spentForCategory(
        [
          item({ id: 'rent', amountCents: 80_000 }),
          item({ id: 'off', amountCents: 10_000, active: false }),
          item({
            id: 'pay',
            amountCents: 200_000,
            direction: 'INCOME',
            category: 'SALARY',
          }),
        ],
        [
          tx({ id: 'coffee', amountCents: 350 }),
          tx({ id: 'bus', amountCents: 220, category: 'TRANSPORT' }),
          tx({ id: 'pay-tx', amountCents: 5_000, kind: 'INCOME', category: 'SALARY' }),
          tx({
            id: 'move',
            amountCents: 1_000,
            kind: 'TRANSFER',
            category: 'OTHER',
          }),
        ],
        'FOOD',
      ),
    ).toBe(350)
  })

  it('counts unpaid scheduled expenses', () => {
    expect(
      spentForCategory(
        [item({ id: 'rent', amountCents: 80_000, paid: false })],
        [],
        'RENT',
      ),
    ).toBe(80_000)
  })
})

describe('splitCategoryCaps', () => {
  it('keeps the first three caps as cards and the rest as rows', () => {
    expect(splitCategoryCaps(['a', 'b', 'c', 'd', 'e'])).toEqual({
      featured: ['a', 'b', 'c'],
      later: ['d', 'e'],
    })
  })
})
