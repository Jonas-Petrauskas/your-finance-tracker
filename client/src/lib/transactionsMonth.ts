import { daysInMonth } from './runway'
import type { Category, Transaction } from './types'

export type MonthChartBucket = {
  startDay: number
  endDay: number
  incomeCents: number
  expenseCents: number
  later: boolean
}

export type CategorySpend = {
  category: Category
  amountCents: number
}

export function chartThroughDay(
  year: number,
  month: number,
  today = new Date(),
) {
  if (today.getFullYear() === year && today.getMonth() + 1 === month) {
    return today.getDate()
  }
  return daysInMonth(year, month)
}

export function monthChartBuckets(
  year: number,
  month: number,
  transactions: Transaction[],
  throughDay: number,
): MonthChartBucket[] {
  const lastDay = daysInMonth(year, month)
  const buckets: MonthChartBucket[] = []

  for (let startDay = 1; startDay <= lastDay; ) {
    const remaining = lastDay - startDay + 1
    const endDay = remaining <= 4 ? lastDay : startDay + 2
    let incomeCents = 0
    let expenseCents = 0
    for (const transaction of transactions) {
      if (
        transaction.occurredOn < startDay ||
        transaction.occurredOn > endDay
      ) {
        continue
      }
      if (transaction.kind === 'INCOME') incomeCents += transaction.amountCents
      if (transaction.kind === 'EXPENSE') expenseCents += transaction.amountCents
    }
    buckets.push({
      startDay,
      endDay,
      incomeCents,
      expenseCents,
      later: startDay > throughDay,
    })
    startDay = endDay + 1
  }

  return buckets
}

export function spendByCategory(transactions: Transaction[]): CategorySpend[] {
  const totals = new Map<Category, number>()
  for (const transaction of transactions) {
    if (transaction.kind !== 'EXPENSE') continue
    totals.set(
      transaction.category,
      (totals.get(transaction.category) ?? 0) + transaction.amountCents,
    )
  }
  return [...totals.entries()]
    .map(([category, amountCents]) => ({ category, amountCents }))
    .sort((a, b) => b.amountCents - a.amountCents || a.category.localeCompare(b.category))
}

export function categoriesInMonth(transactions: Transaction[]): Category[] {
  const seen = new Set<Category>()
  for (const transaction of transactions) {
    if (transaction.kind === 'TRANSFER') continue
    seen.add(transaction.category)
  }
  return [...seen].sort((a, b) => a.localeCompare(b))
}

export function transactionMatchesQuery(
  transaction: Transaction,
  query: string,
  categoryName: string,
  formattedAmount: string,
) {
  const needle = query.trim().toLowerCase()
  if (!needle) return true
  const amount = (transaction.amountCents / 100).toFixed(2)
  const haystack = [
    transaction.name,
    categoryName,
    formattedAmount,
    amount,
    String(transaction.amountCents / 100),
    transaction.label?.name ?? '',
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(needle)
}

export function filterTransactions(
  transactions: Transaction[],
  options: {
    query: string
    category: Category | 'ALL'
    categoryName: (category: Category) => string
    formattedAmount: (amountCents: number) => string
  },
) {
  return transactions.filter((transaction) => {
    if (
      options.category !== 'ALL' &&
      (transaction.kind === 'TRANSFER' ||
        transaction.category !== options.category)
    ) {
      return false
    }
    return transactionMatchesQuery(
      transaction,
      options.query,
      transaction.kind === 'TRANSFER'
        ? ''
        : options.categoryName(transaction.category),
      options.formattedAmount(transaction.amountCents),
    )
  })
}

export function groupTransactionsByDay(transactions: Transaction[]) {
  const byDay = new Map<number, Transaction[]>()
  const ordered = [...transactions].sort((a, b) => {
    if (a.occurredOn !== b.occurredOn) return b.occurredOn - a.occurredOn
    return a.name.localeCompare(b.name)
  })
  for (const transaction of ordered) {
    const list = byDay.get(transaction.occurredOn) ?? []
    list.push(transaction)
    byDay.set(transaction.occurredOn, list)
  }
  return [...byDay.entries()]
}

export function bucketLabel(startDay: number, endDay: number) {
  return startDay === endDay ? String(startDay) : `${startDay}–${endDay}`
}

export function periodOptionValue(year: number, month: number) {
  return `${year}-${month}`
}

export function periodOptionsForMonths(
  months: Array<{ year: number; month: number; label: string }>,
  thisMonthLabel: string,
  currentYear: number,
  currentMonth: number,
) {
  const currentValue = periodOptionValue(currentYear, currentMonth)
  return [
    { value: currentValue, label: thisMonthLabel },
    ...months
      .filter(
        (item) => item.year !== currentYear || item.month !== currentMonth,
      )
      .map((item) => ({
        value: periodOptionValue(item.year, item.month),
        label: item.label,
      })),
  ]
}
