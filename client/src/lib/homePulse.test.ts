import { describe, expect, it } from 'vitest'
import {
  buildHomePulse,
  monthPath,
  monthTabPath,
  pickFocusMonth,
} from './homePulse'
import type { MonthListItem, RecurringItem } from './types'

function month(partial: Partial<MonthListItem> & Pick<MonthListItem, 'id' | 'year' | 'month'>): MonthListItem {
  return {
    label: `${partial.year}-${partial.month}`,
    bankBalanceCents: 0,
    savingsCents: 0,
    summary: { incomeCents: 0, expenseCents: 0, leftCents: 50_000 },
    ...partial,
  }
}

function bill(
  partial: Partial<RecurringItem> & Pick<RecurringItem, 'id' | 'name' | 'billingDay'>,
): RecurringItem {
  return {
    monthId: 'm1',
    amountCents: 2000,
    direction: 'EXPENSE',
    category: 'BILL',
    notes: null,
    active: true,
    paid: false,
    ...partial,
  }
}

describe('month paths', () => {
  it('builds month and tab URLs', () => {
    expect(monthPath(2026, 3)).toBe('/months/2026/3')
    expect(monthTabPath(2026, 3, 'scheduled')).toBe(
      '/months/2026/3?tab=scheduled',
    )
    expect(monthTabPath(2026, 3, 'overview')).toBe('/months/2026/3')
  })
})

describe('pickFocusMonth', () => {
  it('prefers the calendar current month when present', () => {
    const today = new Date(2026, 2, 7) // March
    const focus = pickFocusMonth(
      [month({ id: 'feb', year: 2026, month: 2 }), month({ id: 'mar', year: 2026, month: 3 })],
      today,
    )
    expect(focus?.id).toBe('mar')
  })

  it('falls back to the latest month when current is missing', () => {
    const today = new Date(2026, 2, 7)
    const focus = pickFocusMonth(
      [month({ id: 'jan', year: 2026, month: 1 }), month({ id: 'feb', year: 2026, month: 2 })],
      today,
    )
    expect(focus?.id).toBe('feb')
  })
})

describe('buildHomePulse', () => {
  it('asks to open bills when unpaid items are due soon', () => {
    const today = new Date(2026, 2, 7)
    const pulse = buildHomePulse({
      focus: month({ id: 'mar', year: 2026, month: 3, summary: { incomeCents: 0, expenseCents: 0, leftCents: 40_000 } }),
      items: [bill({ id: 'b1', name: 'Internet', billingDay: 10 })],
      today,
    })

    expect(pulse.action.kind).toBe('open_bills')
    expect(pulse.action.nextName).toBe('Internet')
    expect(pulse.unpaidSoonCount).toBe(1)
  })

  it('asks to add a bill when there are no active expenses', () => {
    const today = new Date(2026, 2, 7)
    const pulse = buildHomePulse({
      focus: month({ id: 'mar', year: 2026, month: 3 }),
      items: [],
      today,
    })

    expect(pulse.action.kind).toBe('add_bill')
    expect(pulse.action.href).toContain('tab=scheduled')
  })
})
