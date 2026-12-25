import { describe, expect, it } from 'vitest'
import { indexMonths, latestTransactions, searchHome, type SearchMonth } from './homeSearch'
import type { RecurringItem, Transaction } from './types'

function tx(id: string, name: string, more: Partial<Transaction> = {}): Transaction {
  return {
    id,
    monthId: 'm',
    kind: 'EXPENSE',
    name,
    amountCents: 4250,
    category: 'FOOD',
    occurredOn: 10,
    notes: null,
    label: null,
    ...more,
  }
}

function bill(id: string, name: string, more: Partial<RecurringItem> = {}): RecurringItem {
  return {
    id,
    monthId: 'm',
    name,
    amountCents: 3500,
    direction: 'EXPENSE',
    category: 'BILL',
    billingDay: 28,
    notes: null,
    active: true,
    paid: false,
    ...more,
  }
}

const january: SearchMonth = {
  id: 'jan', year: 2027, month: 1, label: 'January 2027',
  items: [bill('i-jan', 'Internet')],
  transactions: [],
}
const december: SearchMonth = {
  id: 'dec', year: 2026, month: 12, label: 'December 2026',
  items: [bill('i-dec', 'Internet')],
  transactions: [
    tx('a', 'Groceries', { occurredOn: 3 }),
    tx('b', 'Café', { occurredOn: 24, amountCents: 380, label: { id: 'l', name: 'Must Haves' } }),
  ],
}
const november: SearchMonth = {
  id: 'nov', year: 2026, month: 11, label: 'November 2026',
  items: [bill('i-nov', 'Internet'), bill('g-nov', 'Gym')],
  transactions: [
    tx('c', 'Groceries', { occurredOn: 28 }),
    tx('d', 'To savings', { kind: 'TRANSFER', category: 'OTHER' }),
  ],
}
const months = [november, january, december]

function run(query: string) {
  const index = indexMonths(months, {
    focusId: 'dec',
    categoryName: (category) => category.toLowerCase(),
    formattedAmount: (cents) => `€${(cents / 100).toFixed(2)}`,
  })
  const found = searchHome(index, query)
  return {
    transactions: found.transactions.map((hit) => hit.transaction.id),
    bills: found.bills.map((hit) => hit.item.id),
    months: found.months.map((month) => month.id),
  }
}

describe('searchHome', () => {
  it('returns nothing for a blank query', () => {
    expect(run('  ')).toEqual({ transactions: [], bills: [], months: [] })
  })

  it('finds transactions across months, newest first', () => {
    expect(run('groc').transactions).toEqual(['a', 'c'])
  })

  it('matches label, category, and names without accents', () => {
    expect(run('must').transactions).toEqual(['b'])
    expect(run('cafe').transactions).toEqual(['b'])
    expect(run('food').transactions).toEqual(['b', 'a', 'c'])
  })

  it('matches amounts with a dot, a comma, or a currency sign', () => {
    expect(run('3.80').transactions).toEqual(['b'])
    expect(run('3,80').transactions).toEqual(['b'])
    expect(run('€3.80').transactions).toEqual(['b'])
  })

  it('does not match a transfer by category', () => {
    expect(run('other').transactions).toEqual([])
  })

  it('lists a copied bill once, from the focus month', () => {
    expect(run('internet').bills).toEqual(['i-dec'])
    expect(run('gym').bills).toEqual(['g-nov'])
  })

  it('narrows entries by month', () => {
    expect(run('groceries november').transactions).toEqual(['c'])
    expect(run('internet november').bills).toEqual(['i-nov'])
  })

  it('lists only the month for a month name', () => {
    expect(run('nov')).toEqual({ transactions: [], bills: [], months: ['nov'] })
    expect(run('2026').months).toEqual(['dec', 'nov'])
  })
})

describe('latestTransactions', () => {
  it('takes the newest across months', () => {
    expect(latestTransactions(months, 3).map((hit) => hit.transaction.id)).toEqual([
      'b', 'a', 'c',
    ])
  })
})
