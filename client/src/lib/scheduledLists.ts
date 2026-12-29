import { clampBillingDay } from './runway'
import type { RecurringItem } from './types'

function byActiveThenName(a: RecurringItem, b: RecurringItem) {
  if (a.active !== b.active) return a.active ? -1 : 1
  return a.name.localeCompare(b.name)
}

export function datedScheduledItems(
  items: RecurringItem[],
  year: number,
  month: number,
) {
  return items
    .filter((item) => item.billingDay != null)
    .sort((a, b) => {
      if (a.active !== b.active) return a.active ? -1 : 1
      const dayA = clampBillingDay(a.billingDay ?? 1, year, month)
      const dayB = clampBillingDay(b.billingDay ?? 1, year, month)
      if (dayA !== dayB) return dayA - dayB
      return a.name.localeCompare(b.name)
    })
}

export function undatedScheduledItems(items: RecurringItem[]) {
  return items.filter((item) => item.billingDay == null).sort(byActiveThenName)
}

export function scheduledDaySets(
  datedItems: RecurringItem[],
  year: number,
  month: number,
) {
  const unpaidDays = new Set<number>()
  const paidDays = new Set<number>()

  for (const item of datedItems) {
    if (!item.active || item.billingDay == null) continue
    const day = clampBillingDay(item.billingDay, year, month)
    if (!item.paid) unpaidDays.add(day)
  }

  for (const item of datedItems) {
    if (!item.active || !item.paid || item.billingDay == null) continue
    const day = clampBillingDay(item.billingDay, year, month)
    if (!unpaidDays.has(day)) paidDays.add(day)
  }

  return { unpaidDays, paidDays }
}

export function itemsOnScheduledDay(
  datedItems: RecurringItem[],
  selectedDay: number,
  year: number,
  month: number,
) {
  return datedItems.filter(
    (item) =>
      item.billingDay != null &&
      clampBillingDay(item.billingDay, year, month) === selectedDay,
  )
}

export function firstUnpaidOnDay(
  datedItems: RecurringItem[],
  day: number,
  year: number,
  month: number,
) {
  return datedItems.find(
    (item) =>
      item.active &&
      !item.paid &&
      item.billingDay != null &&
      clampBillingDay(item.billingDay, year, month) === day,
  )
}
