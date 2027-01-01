import { describe, expect, it } from 'vitest'
import type { SearchMonth } from './homeSearch'
import { homeSearchGroups } from './homeSearchGroups'
import type { RecurringItem, Transaction } from './types'

const february: SearchMonth = {
  id: 'feb',
  year: 2026,
  month: 2,
  label: 'February 2026',
  items: [],
  transactions: [],
}

const bill: RecurringItem = {
  id: 'b',
  monthId: 'feb',
  name: 'Rent',
  amountCents: 54000,
  direction: 'EXPENSE',
  category: 'HOME',
  billingDay: 31,
  notes: null,
  active: true,
  paid: false,
}

const transaction: Transaction = {
  id: 't',
  monthId: 'feb',
  kind: 'EXPENSE',
  name: 'Groceries',
  amountCents: 4200,
  category: 'FOOD',
  occurredOn: 3,
  notes: null,
  label: null,
}

const options = { searching: true, money: (cents: number) => String(cents) }

function billHint(more: Partial<RecurringItem>) {
  const item = { ...bill, ...more }
  const [group] = homeSearchGroups(
    { transactions: [], bills: [{ month: february, item }], months: [] },
    options,
  )
  return group.rows[0].hint
}

describe('homeSearchGroups', () => {
  it('leaves out empty groups', () => {
    const groups = homeSearchGroups(
      { transactions: [], bills: [], months: [february] },
      options,
    )
    expect(groups.map((group) => group.key)).toEqual(['months'])
    expect(groups[0].rows[0].to).toBe('/months/2026/2')
  })

  it('signs spending and links to the right tab', () => {
    const [group] = homeSearchGroups(
      {
        transactions: [{ month: february, transaction }],
        bills: [],
        months: [],
      },
      options,
    )
    expect(group.rows[0]).toMatchObject({
      to: '/months/2026/2?tab=transactions',
      hint: 'Feb 3 · Food & Drink',
      amount: '-4200',
    })
  })

  it('names the bill status and keeps the day inside the month', () => {
    expect(billHint({})).toBe('Feb 28 · Unpaid')
    expect(billHint({ paid: true })).toBe('Feb 28 · Paid')
    expect(billHint({ active: false })).toBe('Feb 28 · Turned off')
    expect(billHint({ direction: 'INCOME' })).toBe('Feb 28 · Not received yet')
    expect(billHint({ billingDay: null })).toBe('February 2026 · Unpaid')
  })
})
