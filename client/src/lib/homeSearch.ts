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
  /** The month Home is about. Its copy of a bill is the one to show. */
  focusId: string | null
  categoryName: (category: Category) => string
  formattedAmount: (amountCents: number) => string
}

type Indexed<T> = { hit: T; entry: string; month: string }

export type HomeSearchIndex = {
  transactions: Indexed<TransactionHit>[]
  bills: Indexed<BillHit>[]
  months: { hit: SearchMonth; month: string }[]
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
function matches(words: string[], { entry, month }: Indexed<unknown>) {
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

/** Prepares the searchable text once, so typing stays fast with a long history. */
export function indexMonths(
  months: SearchMonth[],
  { focusId, categoryName, formattedAmount }: Options,
): HomeSearchIndex {
  const monthText = new Map(
    months.map((month) => [month.id, normalize(month.label)]),
  )

  function indexed<T extends { month: SearchMonth }>(hit: T, parts: string[]) {
    return {
      hit,
      entry: normalize(parts.join(' ')),
      month: monthText.get(hit.month.id) ?? '',
    }
  }

  return {
    transactions: newestTransactions(months).map((hit) => {
      const { transaction } = hit
      return indexed(hit, [
        transaction.name,
        transaction.kind === 'TRANSFER'
          ? ''
          : categoryName(transaction.category),
        transaction.label?.name ?? '',
        amountText(
          transaction.amountCents,
          formattedAmount(transaction.amountCents),
        ),
      ])
    }),
    bills: [...months]
      .sort((a, b) => {
        if (a.id === focusId) return -1
        if (b.id === focusId) return 1
        return monthOrder(b) - monthOrder(a)
      })
      .flatMap((month) =>
        month.items.map((item) =>
          indexed({ month, item }, [
            item.name,
            categoryName(item.category),
            amountText(item.amountCents, formattedAmount(item.amountCents)),
          ]),
        ),
      ),
    months: [...months]
      .sort((a, b) => monthOrder(b) - monthOrder(a))
      .map((month) => ({ hit: month, month: monthText.get(month.id) ?? '' })),
  }
}

export function searchHome(
  index: HomeSearchIndex,
  query: string,
): HomeSearchResults {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return { transactions: [], bills: [], months: [] }

  // Bills are copied into every month, so each one is listed once.
  const bills = new Map<string, BillHit>()
  for (const entry of index.bills) {
    const { item } = entry.hit
    const key = `${item.direction}:${normalize(item.name)}`
    if (!bills.has(key) && matches(words, entry)) bills.set(key, entry.hit)
  }

  return {
    transactions: index.transactions
      .filter((entry) => matches(words, entry))
      .map((entry) => entry.hit),
    bills: [...bills.values()],
    months: index.months
      .filter(({ month }) => words.every((word) => month.includes(word)))
      .map((entry) => entry.hit),
  }
}
