import { amountToCents } from './format'
import { billDayLabel } from './homePulse'
import { daysInMonth, defaultMonthDay } from './runway'
import {
  categoryLabel,
  defaultCategoryForTransactionKind,
  type Category,
  type Direction,
  type ItemInput,
  type TransactionInput,
} from './types'

export type DraftDate = { year: number; month: number; day: number }

type YearMonth = { year: number; month: number }

export type DraftRepeat = 'NEVER' | 'MONTHLY'

/** What the person has entered so far, before it is saved. */
export type TransactionDraft = {
  kind: Direction
  amount: string
  category: Category
  date: DraftDate
  repeat: DraftRepeat
  description: string
  labelName: string
}

/** A monthly entry is a scheduled bill; anything else is a transaction. */
export type DraftEntry =
  | { repeat: 'NEVER'; input: TransactionInput }
  | { repeat: 'MONTHLY'; input: ItemInput }

export type DayChoice = { key: 'today' | 'yesterday'; date: DraftDate }

export function newTransactionDraft(
  year: number,
  month: number,
  today = new Date(),
): TransactionDraft {
  return {
    kind: 'EXPENSE',
    amount: '',
    category: defaultCategoryForTransactionKind('EXPENSE'),
    date: { year, month, day: defaultMonthDay(year, month, today) },
    repeat: 'NEVER',
    description: '',
    labelName: '',
  }
}

/** Categories differ per type, so a new type starts on its own default. */
export function withKind(
  draft: TransactionDraft,
  kind: Direction,
): TransactionDraft {
  if (kind === draft.kind) return draft
  return { ...draft, kind, category: defaultCategoryForTransactionKind(kind) }
}

export function sameDate(a: DraftDate, b: DraftDate) {
  return a.year === b.year && a.month === b.month && a.day === b.day
}

export function isDraftChanged(draft: TransactionDraft, blank: TransactionDraft) {
  return (
    draft.kind !== blank.kind ||
    draft.amount.trim() !== '' ||
    draft.category !== blank.category ||
    !sameDate(draft.date, blank.date) ||
    draft.repeat !== blank.repeat ||
    draft.description.trim() !== '' ||
    draft.labelName.trim() !== ''
  )
}

/**
 * The saved shape, or null while the amount is missing. Without a description
 * the category names the entry, so no list shows an empty row.
 */
export function draftToEntry(draft: TransactionDraft): DraftEntry | null {
  const amountCents = amountToCents(draft.amount)
  if (amountCents === null) return null
  const shared = {
    name: draft.description.trim() || categoryLabel(draft.category),
    amountCents,
    category: draft.category,
    notes: null,
  }
  if (draft.repeat === 'MONTHLY') {
    return {
      repeat: 'MONTHLY',
      input: {
        ...shared,
        direction: draft.kind,
        billingDay: draft.date.day,
      },
    }
  }
  return {
    repeat: 'NEVER',
    input: {
      ...shared,
      kind: draft.kind,
      occurredOn: draft.date.day,
      labelName: draft.labelName.trim() || null,
    },
  }
}

function hasMonth(months: YearMonth[], { year, month }: YearMonth) {
  return months.some((item) => item.year === year && item.month === month)
}

/** Date shortcuts, as long as their month has been added. */
export function dayChoices(months: YearMonth[], today = new Date()): DayChoice[] {
  const choice = (key: DayChoice['key'], back: number): DayChoice => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - back,
    )
    return {
      key,
      date: {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate(),
      },
    }
  }
  return [choice('today', 0), choice('yesterday', 1)].filter((item) =>
    hasMonth(months, item.date),
  )
}

/** The closest added month before (-1) or after (1) the given one. */
export function neighborMonth<T extends YearMonth>(
  months: T[],
  from: YearMonth,
  step: -1 | 1,
): T | null {
  const key = (item: YearMonth) => (item.year * 12 + item.month) * step
  return (
    months
      .filter((item) => key(item) > key(from))
      .sort((a, b) => key(a) - key(b))[0] ?? null
  )
}

/** Empty cells before the first day in a Monday-start month, then its days. */
export function monthCells({ year, month }: YearMonth) {
  return {
    leading: (new Date(year, month - 1, 1).getDay() + 6) % 7,
    days: Array.from({ length: daysInMonth(year, month) }, (_, i) => i + 1),
  }
}

/** Names the year only when it is not the current one. */
export function draftDateLabel(
  date: DraftDate,
  locale = 'en',
  today = new Date(),
) {
  const label = billDayLabel(date.year, date.month, date.day, locale)
  return date.year === today.getFullYear() ? label : `${label}, ${date.year}`
}

/** Categories whose visible name contains the search. */
export function filterCategories(categories: Category[], query: string) {
  const text = query.trim().toLowerCase()
  return categories.filter((category) =>
    categoryLabel(category).toLowerCase().includes(text),
  )
}

/** Saved labels, plus the chosen one when it is new. */
export function labelChoices(saved: string[], chosen: string) {
  const name = chosen.trim()
  if (!name || saved.some((label) => sameLabel(label, name))) return saved
  return [...saved, name]
}

export function sameLabel(a: string, b: string) {
  return a.trim().toLowerCase() === b.trim().toLowerCase()
}
