import { describe, expect, it } from 'vitest'
import type { Transaction } from './types'
import {
  bucketLabel,
  categoriesInMonth,
  chartThroughDay,
  filterTransactions,
  groupTransactionsByDay,
  monthChartBuckets,
  spendByCategory,
  transactionMatchesQuery,
} from './transactionsMonth'

function tx(
  partial: Partial<Transaction> &
    Pick<Transaction, 'id' | 'name' | 'kind' | 'amountCents' | 'occurredOn'>,
): Transaction {
  return {
    monthId: 'm1',
    category: 'FOOD',
    notes: null,
    label: null,
    ...partial,
  }
}

describe('chartThroughDay', () => {
  it('uses today in the open month', () => {
    expect(chartThroughDay(2026, 12, new Date(2026, 11, 21))).toBe(21)
  })

  it('uses the last day in another month', () => {
    expect(chartThroughDay(2026, 11, new Date(2026, 11, 21))).toBe(30)
  })
})

describe('monthChartBuckets', () => {
  it('groups December into 3-day buckets and marks later days', () => {
    const buckets = monthChartBuckets(
      2026,
      12,
      [
        tx({
          id: '1',
          name: 'Coffee',
          kind: 'EXPENSE',
          amountCents: 300,
          occurredOn: 21,
        }),
        tx({
          id: '2',
          name: 'Refund',
          kind: 'INCOME',
          amountCents: 1000,
          occurredOn: 21,
          category: 'EXTRA_INCOME',
        }),
        tx({
          id: '3',
          name: 'Move',
          kind: 'TRANSFER',
          amountCents: 5000,
          occurredOn: 21,
          category: 'OTHER',
        }),
      ],
      21,
    )

    expect(buckets).toHaveLength(10)
    expect(buckets[6]).toMatchObject({
      startDay: 19,
      endDay: 21,
      incomeCents: 1000,
      expenseCents: 300,
      later: false,
    })
    expect(buckets[7]?.later).toBe(true)
    expect(buckets[9]).toMatchObject({ startDay: 28, endDay: 31 })
    expect(bucketLabel(28, 31)).toBe('28–31')
  })
})

describe('spendByCategory', () => {
  it('totals expenses and skips income and transfers', () => {
    expect(
      spendByCategory([
        tx({
          id: '1',
          name: 'Coffee',
          kind: 'EXPENSE',
          amountCents: 300,
          occurredOn: 21,
        }),
        tx({
          id: '2',
          name: 'Lunch',
          kind: 'EXPENSE',
          amountCents: 500,
          occurredOn: 21,
        }),
        tx({
          id: '3',
          name: 'Refund',
          kind: 'INCOME',
          amountCents: 1000,
          occurredOn: 21,
          category: 'EXTRA_INCOME',
        }),
      ]),
    ).toEqual([{ category: 'FOOD', amountCents: 800 }])
  })
})

describe('filterTransactions', () => {
  const coffee = tx({
    id: '1',
    name: 'Coffee',
    kind: 'EXPENSE',
    amountCents: 300,
    occurredOn: 21,
  })
  const refund = tx({
    id: '2',
    name: 'Refund',
    kind: 'INCOME',
    amountCents: 1000,
    occurredOn: 21,
    category: 'EXTRA_INCOME',
  })

  it('matches name, category, amount, and label', () => {
    const labeled = tx({
      id: '4',
      name: 'Coffee',
      kind: 'EXPENSE',
      amountCents: 300,
      occurredOn: 21,
      label: { id: 'l1', name: 'Must Haves' },
    })
    expect(transactionMatchesQuery(coffee, 'cof', 'Food', '€3.00')).toBe(true)
    expect(transactionMatchesQuery(coffee, 'food', 'Food', '€3.00')).toBe(true)
    expect(transactionMatchesQuery(coffee, '3.00', 'Food', '€3.00')).toBe(true)
    expect(transactionMatchesQuery(coffee, 'rent', 'Food', '€3.00')).toBe(false)
    expect(transactionMatchesQuery(labeled, 'must', 'Food', '€3.00')).toBe(true)
  })

  it('keeps one category and drops the rest', () => {
    expect(
      filterTransactions([coffee, refund], {
        query: '',
        category: 'FOOD',
        categoryName: (category) => category,
        formattedAmount: (cents) => String(cents),
      }).map((item) => item.id),
    ).toEqual(['1'])
  })
})

describe('categoriesInMonth', () => {
  it('lists categories used this month', () => {
    expect(
      categoriesInMonth([
        tx({
          id: '1',
          name: 'Coffee',
          kind: 'EXPENSE',
          amountCents: 300,
          occurredOn: 21,
        }),
        tx({
          id: '2',
          name: 'Move',
          kind: 'TRANSFER',
          amountCents: 5000,
          occurredOn: 21,
          category: 'OTHER',
        }),
      ]),
    ).toEqual(['FOOD'])
  })
})

describe('groupTransactionsByDay', () => {
  it('lists later days first', () => {
    const groups = groupTransactionsByDay([
      tx({
        id: '1',
        name: 'Coffee',
        kind: 'EXPENSE',
        amountCents: 300,
        occurredOn: 21,
      }),
      tx({
        id: '2',
        name: 'Lunch',
        kind: 'EXPENSE',
        amountCents: 500,
        occurredOn: 15,
      }),
    ])
    expect(groups.map(([day]) => day)).toEqual([21, 15])
  })
})
