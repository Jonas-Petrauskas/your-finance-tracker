import type { Direction, TransactionKind } from '../../generated/prisma/index.js'

export type SummaryItem = {
  amountCents: number
  direction: Direction
  active: boolean
}

export type SummaryTransaction = {
  amountCents: number
  kind: TransactionKind
}

export function computeMonthSummary(
  items: SummaryItem[],
  transactions: SummaryTransaction[],
) {
  let incomeCents = 0
  let expenseCents = 0

  for (const item of items) {
    if (!item.active) continue
    if (item.direction === 'INCOME') incomeCents += item.amountCents
    else expenseCents += item.amountCents
  }

  for (const transaction of transactions) {
    if (transaction.kind === 'INCOME') incomeCents += transaction.amountCents
    else if (transaction.kind === 'EXPENSE') expenseCents += transaction.amountCents
  }

  return {
    incomeCents,
    expenseCents,
    leftCents: incomeCents - expenseCents,
  }
}
