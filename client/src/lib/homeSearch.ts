import type { Category, RecurringItem, Transaction } from './types'

export type SearchMonth = {
  id: string
  year: number
  month: number
  label: string
  items: RecurringItem[]
  transactions: Transaction[]
}

export type TransactionHit = { month: SearchMonth; transaction: Transaction }
export type BillHit = { month: SearchMonth; item: RecurringItem }

export type HomeSearchResults = {
  transactions: TransactionHit[]
  bills: BillHit[]
  months: SearchMonth[]
}

type Options = {
  query: string
  /** The month Home is about. Its copy of a bill is the one to show. */
  focusId: string | null
  categoryName: (category: Category) => string
  formattedAmount: (amountCents: number) => string
}

function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\p{Sc}/gu, '')
    .toLowerCase()
}

function monthOrder(month: SearchMonth) {
  return month.year * 12 + month.month
}

function amountText(amountCents: number, formatted: string) {
  const plain = (amountCents / 100).toFixed(2)
  return `${formatted} ${plain} ${plain.replace('.', ',')}`
}

/**
 * Every word must be found. A month name narrows the results, but at least one
 * word has to be in the entry itself, so "november" does not list all of November.
 */
function matches(words: string[], own: string, monthLabel: string) {
  const entry = normalize(own)
  const month = normalize(monthLabel)
  return (
    words.some((word) => entry.includes(word)) &&
    words.every((word) => entry.includes(word) || month.includes(word))
  )
}

/** Newest first across all months. */
export function latestTransactions(
  months: SearchMonth[],
  limit: number,
): TransactionHit[] {
  return newestTransactions(months).slice(0, limit)
}

function newestTransactions(months: SearchMonth[]): TransactionHit[] {
  return [...months]
    .sort((a, b) => monthOrder(b) - monthOrder(a))
    .flatMap((month) =>
      [...month.transactions]
        .sort((a, b) => b.occurredOn - a.occurredOn)
        .map((transaction) => ({ month, transaction })),
    )
}

export function searchHome(
  months: SearchMonth[],
  { query, focusId, categoryName, formattedAmount }: Options,
): HomeSearchResults {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return { transactions: [], bills: [], months: [] }

  const transactions = newestTransactions(months).filter(
    ({ month, transaction }) =>
      matches(
        words,
        [
          transaction.name,
          transaction.kind === 'TRANSFER'
            ? ''
            : categoryName(transaction.category),
          transaction.label?.name ?? '',
          amountText(
            transaction.amountCents,
            formattedAmount(transaction.amountCents),
          ),
        ].join(' '),
        month.label,
      ),
  )

  // Bills are copied into every month, so each one is listed once.
  const seen = new Set<string>()
  const bills = [...months]
    .sort((a, b) => {
      if (a.id === focusId) return -1
      if (b.id === focusId) return 1
      return monthOrder(b) - monthOrder(a)
    })
    .flatMap((month) => month.items.map((item) => ({ month, item })))
    .filter(({ month, item }) => {
      const key = `${item.direction}:${normalize(item.name)}`
      if (seen.has(key)) return false
      const found = matches(
        words,
        [
          item.name,
          categoryName(item.category),
          amountText(item.amountCents, formattedAmount(item.amountCents)),
        ].join(' '),
        month.label,
      )
      if (found) seen.add(key)
      return found
    })

  return {
    transactions,
    bills,
    months: [...months]
      .sort((a, b) => monthOrder(b) - monthOrder(a))
      .filter((month) => {
        const label = normalize(month.label)
        return words.every((word) => label.includes(word))
      }),
  }
}
