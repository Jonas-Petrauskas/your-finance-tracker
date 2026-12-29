import { describe, expect, it } from 'vitest'
import {
  datedScheduledItems,
  firstUnpaidOnDay,
  itemsOnScheduledDay,
  scheduledDaySets,
  undatedScheduledItems,
} from './scheduledLists'
import type { RecurringItem } from './types'

function item(
  partial: Partial<RecurringItem> & Pick<RecurringItem, 'id' | 'name'>,
): RecurringItem {
  return {
    monthId: 'm1',
    amountCents: 2000,
    direction: 'EXPENSE',
    category: 'BILL',
    billingDay: 10,
    notes: null,
    active: true,
    paid: false,
    ...partial,
  }
}

describe('scheduled lists', () => {
  it('sorts dated items and keeps undated items separate', () => {
    const items = [
      item({ id: 'b', name: 'Rent', billingDay: 5 }),
      item({ id: 'c', name: 'Internet', billingDay: 5 }),
      item({ id: 'd', name: 'Cash', billingDay: null }),
      item({ id: 'a', name: 'Off bill', billingDay: 2, active: false }),
    ]

    expect(datedScheduledItems(items, 2026, 12).map((entry) => entry.id)).toEqual([
      'c',
      'b',
      'a',
    ])
    expect(undatedScheduledItems(items).map((entry) => entry.id)).toEqual(['d'])
  })

  it('marks a day unpaid when any open item remains', () => {
    const dated = datedScheduledItems(
      [
        item({ id: 'paid', name: 'Paid', billingDay: 4, paid: true }),
        item({ id: 'open', name: 'Open', billingDay: 4 }),
        item({ id: 'done', name: 'Done', billingDay: 8, paid: true }),
      ],
      2026,
      12,
    )
    const { unpaidDays, paidDays } = scheduledDaySets(dated, 2026, 12)

    expect([...unpaidDays]).toEqual([4])
    expect([...paidDays]).toEqual([8])
  })

  it('lists the selected day and the first unpaid item due that day', () => {
    const dated = datedScheduledItems(
      [
        item({ id: 'later', name: 'Later', billingDay: 21 }),
        item({ id: 'today', name: 'Today', billingDay: 21 }),
      ],
      2026,
      12,
    )

    expect(itemsOnScheduledDay(dated, 21, 2026, 12).map((entry) => entry.id)).toEqual([
      'later',
      'today',
    ])
    expect(firstUnpaidOnDay(dated, 21, 2026, 12)?.id).toBe('later')
  })
})
