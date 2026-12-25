import { describe, expect, it } from 'vitest'
import {
  buildHomePulse,
  isBillPastDue,
  monthPath,
  monthTabPath,
  pickFocusMonth,
  pickMonthToAdd,
  weekStatus,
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

  it('sends review to transactions when bills exist and nothing is due soon', () => {
    const today = new Date(2026, 2, 20)
    const pulse = buildHomePulse({
      focus: month({ id: 'mar', year: 2026, month: 3 }),
      items: [bill({ id: 'b1', name: 'Internet', billingDay: 4, paid: true })],
      today,
    })

    expect(pulse.action.kind).toBe('review_month')
    expect(pulse.action.href).toContain('tab=transactions')
  })

  it('marks a month incomplete when payday is in and no bills exist', () => {
    const today = new Date(2026, 2, 7)
    const pulse = buildHomePulse({
      focus: month({
        id: 'mar',
        year: 2026,
        month: 3,
        bankBalanceCents: 80_000,
        savingsCents: 20_000,
        summary: { incomeCents: 250_000, expenseCents: 0, leftCents: 250_000 },
      }),
      items: [
        bill({
          id: 'pay',
          name: 'Payday',
          billingDay: 1,
          direction: 'INCOME',
          category: 'SALARY',
        }),
      ],
      today,
    })

    expect(pulse.incomplete).toBe(true)
    expect(pulse.action.kind).toBe('add_bill')
    expect(pulse.cashCents).toBe(80_000)
    expect(pulse.wealthCents).toBe(100_000)
    expect(pulse.incomeCents).toBe(250_000)
    expect(pulse.expenseCents).toBe(0)
  })
})

describe('weekStatus', () => {
  const base = {
    year: 2026,
    month: 3,
    incomeCents: 110_000,
    expenseCents: 95_000,
    leftCents: 15_000,
    incomplete: false,
    today: new Date(2026, 2, 7),
  }

  it('follows leftover in the current month', () => {
    expect(weekStatus(base)).toBe('fine')
    expect(weekStatus({ ...base, expenseCents: 110_000, leftCents: 0 })).toBe('zero')
    expect(weekStatus({ ...base, expenseCents: 120_000, leftCents: -10_000 })).toBe('over')
  })

  it('does not call an unlogged month fine or spent', () => {
    expect(
      weekStatus({ ...base, incomeCents: 0, expenseCents: 0, leftCents: 0 }),
    ).toBe('empty')
  })

  it('makes no week claim for another month', () => {
    expect(weekStatus({ ...base, month: 2 })).toBe('other-month')
  })

  it('puts incomplete first', () => {
    expect(weekStatus({ ...base, incomplete: true })).toBe('incomplete')
  })
})

describe('pickMonthToAdd', () => {
  const today = new Date(2027, 0, 3)

  it('starts with the current month when there are none', () => {
    expect(pickMonthToAdd([], today)).toEqual({ year: 2027, month: 1, started: false })
  })

  it('follows the latest month across a year end', () => {
    const months = [{ year: 2026, month: 11 }, { year: 2026, month: 12 }]
    expect(pickMonthToAdd(months, new Date(2026, 11, 25))).toEqual({
      year: 2027,
      month: 1,
      started: false,
    })
    expect(pickMonthToAdd(months, today).started).toBe(true)
  })

  it('names the month that is really created after a gap', () => {
    expect(pickMonthToAdd([{ year: 2026, month: 10 }], today)).toEqual({
      year: 2026,
      month: 11,
      started: true,
    })
  })
})

describe('isBillPastDue', () => {
  it('counts a bill due today as still ahead', () => {
    const today = new Date(2026, 11, 25, 18)
    expect(isBillPastDue(2026, 12, 24, today)).toBe(true)
    expect(isBillPastDue(2026, 12, 25, today)).toBe(false)
  })
})
