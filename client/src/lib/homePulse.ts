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

export type HomePulseSnapshot = {
  year: number
  month: number
  label: string
  leftCents: number
  dailyBudgetCents: number
  daysRemaining: number
  unpaidSoon: PulseDueItem[]
  unpaidSoonCount: number
  unpaidExpenseCents: number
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

const SOON_WINDOW_DAYS = 7

/** Prefer calendar current month in the list; else latest chronologically. */
export function pickFocusMonth(
  months: MonthListItem[],
  today = new Date(),
): MonthListItem | null {
  if (months.length === 0) return null
  const y = today.getFullYear()
  const m = today.getMonth() + 1
  const current = months.find((entry) => entry.year === y && entry.month === m)
  if (current) return current
  return [...months].sort((a, b) =>
    a.year === b.year ? a.month - b.month : a.year - b.year,
  ).at(-1)!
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
    items,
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
    year: focus.year,
    month: focus.month,
    label: focus.label,
    leftCents: focus.summary.leftCents,
    dailyBudgetCents: runway.dailyBudgetCents,
    daysRemaining: runway.daysRemaining,
    unpaidSoon,
    unpaidSoonCount: unpaidSoon.length,
    unpaidExpenseCents: runway.unpaidExpenseCents,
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

export type WeekDayChip = {
  weekday: string
  date: number
  isToday: boolean
  isPast: boolean
}

const WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** Monday-start week containing `today`. */
export function weekContaining(today = new Date()) {
  const start = startOfDay(today)
  const day = start.getDay()
  const mondayOffset = day === 0 ? -6 : 1 - day
  const monday = new Date(start)
  monday.setDate(start.getDate() + mondayOffset)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  return { monday, sunday }
}

export function weekDayChips(today = new Date()): WeekDayChip[] {
  const { monday } = weekContaining(today)
  const todayStart = startOfDay(today)

  return WEEKDAY_LABELS.map((weekday, index) => {
    const day = new Date(monday)
    day.setDate(monday.getDate() + index)
    const dayStart = startOfDay(day)
    return {
      weekday,
      date: day.getDate(),
      isToday: dayStart.getTime() === todayStart.getTime(),
      isPast: dayStart.getTime() < todayStart.getTime(),
    }
  })
}

/** e.g. "DEC 7–13" */
export function weekRangeLabel(today = new Date(), locale = 'en') {
  const { monday, sunday } = weekContaining(today)
  const month = monday
    .toLocaleDateString(locale, { month: 'short' })
    .toUpperCase()
  return `${month} ${monday.getDate()}–${sunday.getDate()}`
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
