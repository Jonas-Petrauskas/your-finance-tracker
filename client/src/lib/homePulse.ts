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
  action: HomePulseAction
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
  const basePath = `/months/${focus.year}/${focus.month}`
  const hasAnyActiveExpense = items.some(
    (item) => item.active && item.direction === 'EXPENSE',
  )

  let action: HomePulseAction
  if (unpaidSoon.length > 0) {
    action = {
      kind: 'open_bills',
      href: `${basePath}?tab=bills`,
      nextName: unpaidSoon[0]!.name,
    }
  } else if (!hasAnyActiveExpense) {
    action = {
      kind: 'add_bill',
      href: `${basePath}?tab=bills`,
    }
  } else {
    action = {
      kind: 'review_month',
      href: basePath,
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
    action,
  }
}
