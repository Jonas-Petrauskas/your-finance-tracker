import { clampBillingDay, computeRunway } from './runway'
import type { MonthListItem, RecurringItem } from './types'

export type PulseDueItem = {
  id: string
  name: string
  amountCents: number
  billingDay: number
}

export type HomePulseAction = {
  kind: 'open_bills' | 'add_bill' | 'review_month'
  href: string
  nextName?: string
}

export function monthPath(year: number, month: number) {
  return `/months/${year}/${month}`
}

export function monthTabPath(
  year: number,
  month: number,
  tab?: 'overview' | 'scheduled' | 'transactions' | 'budgets' | 'wealth' | 'goals',
) {
  const base = monthPath(year, month)
  return tab && tab !== 'overview' ? `${base}?tab=${tab}` : base
}

export type WeekStatus =
  | 'fine'
  | 'zero'
  | 'over'
  | 'empty'
  | 'incomplete'
  | 'other-month'

export type HomePulseSnapshot = {
  status: WeekStatus
  year: number
  month: number
  label: string
  incomeCents: number
  expenseCents: number
  leftCents: number
  dailyBudgetCents: number
  daysRemaining: number
  unpaidSoon: PulseDueItem[]
  unpaidSoonCount: number
  incomplete: boolean
  cashCents: number
  wealthCents: number
  action: HomePulseAction
}

export function isMonthIncomplete(items: RecurringItem[]) {
  const paydayIn = items.some(
    (item) => item.active && item.direction === 'INCOME',
  )
  const hasBill = items.some(
    (item) => item.active && item.direction === 'EXPENSE',
  )
  return paydayIn && !hasBill
}

/** What Home may honestly say. "Fine" only means leftover is above zero. */
export function weekStatus(params: {
  year: number
  month: number
  incomeCents: number
  expenseCents: number
  leftCents: number
  incomplete: boolean
  today?: Date
}): WeekStatus {
  if (params.incomplete) return 'incomplete'
  if (monthRelation(params.year, params.month, params.today) !== 'current') {
    return 'other-month'
  }
  if (params.incomeCents === 0 && params.expenseCents === 0) return 'empty'
  if (params.leftCents < 0) return 'over'
  return params.leftCents === 0 ? 'zero' : 'fine'
}

const SOON_WINDOW_DAYS = 7

/** Prefer calendar current month in the list; else latest chronologically. */
export function pickFocusMonth<T extends { year: number; month: number }>(
  months: T[],
  today = new Date(),
): T | null {
  if (months.length === 0) return null
  const y = today.getFullYear()
  const m = today.getMonth() + 1
  const current = months.find((entry) => entry.year === y && entry.month === m)
  if (current) return current
  return [...months].sort((a, b) =>
    a.year === b.year ? a.month - b.month : a.year - b.year,
  ).at(-1)!
}

export type MonthToAdd = {
  year: number
  month: number
  /** True when tracking has fallen behind and this month has already begun. */
  started: boolean
}

/** The month the server creates next: after the latest one, or this month first. */
export function pickMonthToAdd(
  months: Pick<MonthListItem, 'year' | 'month'>[],
  today = new Date(),
): MonthToAdd {
  const monthIndex = (year: number, month: number) => year * 12 + month - 1
  const current = monthIndex(today.getFullYear(), today.getMonth() + 1)
  const next = months.length
    ? Math.max(...months.map((entry) => monthIndex(entry.year, entry.month))) + 1
    : current
  return {
    year: Math.floor(next / 12),
    month: (next % 12) + 1,
    started: months.length > 0 && next <= current,
  }
}

export function listUnpaidSoon(
  year: number,
  month: number,
  items: RecurringItem[],
  today = new Date(),
  withinDays = SOON_WINDOW_DAYS,
): PulseDueItem[] {
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() + 1 === month
  const todayDay = isCurrentMonth ? today.getDate() : 1
  const horizon = todayDay + withinDays

  return items
    .filter((item) => {
      if (!item.active || item.paid || item.direction !== 'EXPENSE') return false
      if (item.billingDay == null) return false
      const day = clampBillingDay(item.billingDay, year, month)
      return day <= horizon
    })
    .map((item) => ({
      id: item.id,
      name: item.name,
      amountCents: item.amountCents,
      billingDay: clampBillingDay(item.billingDay!, year, month),
    }))
    .sort((a, b) => a.billingDay - b.billingDay || a.name.localeCompare(b.name))
}

export function buildHomePulse(params: {
  focus: MonthListItem
  items: RecurringItem[]
  today?: Date
}): HomePulseSnapshot {
  const today = params.today ?? new Date()
  const { focus, items } = params
  const runway = computeRunway(
    focus.year,
    focus.month,
    focus.summary.leftCents,
    today,
  )
  const unpaidSoon = listUnpaidSoon(focus.year, focus.month, items, today)
  const billsPath = monthTabPath(focus.year, focus.month, 'scheduled')
  const incomplete = isMonthIncomplete(items)
  const hasAnyActiveExpense = items.some(
    (item) => item.active && item.direction === 'EXPENSE',
  )

  let action: HomePulseAction
  if (incomplete || !hasAnyActiveExpense) {
    action = {
      kind: 'add_bill',
      href: billsPath,
    }
  } else if (unpaidSoon.length > 0) {
    action = {
      kind: 'open_bills',
      href: billsPath,
      nextName: unpaidSoon[0]!.name,
    }
  } else {
    action = {
      kind: 'review_month',
      href: monthTabPath(focus.year, focus.month, 'transactions'),
    }
  }

  return {
    status: weekStatus({
      year: focus.year,
      month: focus.month,
      ...focus.summary,
      incomplete,
      today,
    }),
    year: focus.year,
    month: focus.month,
    label: focus.label,
    incomeCents: focus.summary.incomeCents,
    expenseCents: focus.summary.expenseCents,
    leftCents: focus.summary.leftCents,
    dailyBudgetCents: runway.dailyBudgetCents,
    daysRemaining: runway.daysRemaining,
    unpaidSoon,
    unpaidSoonCount: unpaidSoon.length,
    incomplete,
    cashCents: focus.bankBalanceCents,
    wealthCents: focus.bankBalanceCents + focus.savingsCents,
    action,
  }
}

export type MonthRelation = 'current' | 'previous' | 'upcoming'

export function monthRelation(
  year: number,
  month: number,
  today = new Date(),
): MonthRelation {
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth() + 1
  if (year === currentYear && month === currentMonth) return 'current'
  if (year > currentYear || (year === currentYear && month > currentMonth)) {
    return 'upcoming'
  }
  return 'previous'
}

/** e.g. "Dec 10" for a billing day in a given month. */
export function billDayLabel(
  year: number,
  month: number,
  day: number,
  locale = 'en',
) {
  return new Date(year, month - 1, day).toLocaleDateString(locale, {
    month: 'short',
    day: 'numeric',
  })
}

export function isBillPastDue(
  year: number,
  month: number,
  day: number,
  today = new Date(),
) {
  const startOfToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  )
  return new Date(year, month - 1, day) < startOfToday
}

/** e.g. "January". */
export function monthName(year: number, month: number, locale = 'en') {
  return new Date(year, month - 1, 1).toLocaleDateString(locale, {
    month: 'long',
  })
}
