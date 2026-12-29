import type { Category, RecurringItem, Transaction } from './types'

export type CapProgress = {
  spentCents: number
  capCents: number
  leftCents: number
  usedPct: number
  over: boolean
}

export function capProgress(spentCents: number, capCents: number): CapProgress {
  const leftCents = capCents - spentCents
  const usedPct =
    capCents <= 0 ? 0 : Math.min(100, Math.round((spentCents / capCents) * 100))
  return {
    spentCents,
    capCents,
    leftCents,
    usedPct,
    over: leftCents < 0,
  }
}

export function spentForCategory(
  items: RecurringItem[],
  transactions: Transaction[],
  category: Category,
) {
  let spentCents = 0

  for (const item of items) {
    if (!item.active || item.direction !== 'EXPENSE') continue
    if (item.category === category) spentCents += item.amountCents
  }

  for (const transaction of transactions) {
    if (transaction.kind !== 'EXPENSE') continue
    if (transaction.category === category) spentCents += transaction.amountCents
  }

  return spentCents
}

export function splitCategoryCaps<T>(caps: T[]) {
  return {
    featured: caps.slice(0, 3),
    later: caps.slice(3),
  }
}
