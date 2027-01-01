export type Direction = 'INCOME' | 'EXPENSE'
export type TransactionKind = 'INCOME' | 'EXPENSE' | 'TRANSFER'
export type Category =
  | 'FOOD'
  | 'SHOPPING'
  | 'TRANSPORT'
  | 'HOME'
  | 'BILL'
  | 'ENTERTAINMENT'
  | 'CAR'
  | 'TRAVEL'
  | 'FAMILY'
  | 'HEALTH'
  | 'EDUCATION'
  | 'GROCERIES'
  | 'GIFTS'
  | 'SPORT'
  | 'BEAUTY'
  | 'WORK'
  | 'SUBSCRIPTION'
  | 'DONATIONS'
  | 'SALARY'
  | 'BUSINESS'
  | 'EXTRA_INCOME'
  | 'LOAN'
  | 'PARENTAL_LEAVE'
  | 'INSURANCE'
  | 'RECONCILIATION'
  | 'OTHER'

export type RecurringItem = {
  id: string
  monthId: string
  name: string
  amountCents: number
  direction: Direction
  category: Category
  billingDay: number | null
  notes: string | null
  active: boolean
  paid: boolean
}

export type Label = {
  id: string
  name: string
}

export type Transaction = {
  id: string
  monthId: string
  kind: TransactionKind
  name: string
  amountCents: number
  category: Category
  occurredOn: number
  notes: string | null
  label: Label | null
}

export type CategoryBudget = {
  id: string
  category: Category
  amountCents: number
}

export type Goal = {
  id: string
  name: string
  targetCents: number
}

export type MonthlySummary = {
  incomeCents: number
  expenseCents: number
  leftCents: number
}

export type Month = {
  id: string
  year: number
  month: number
  label: string
  bankBalanceCents: number
  savingsCents: number
  monthCapCents: number | null
  items: RecurringItem[]
  transactions: Transaction[]
  budgets: CategoryBudget[]
  summary: MonthlySummary
}

export type MonthListItem = {
  id: string
  year: number
  month: number
  label: string
  bankBalanceCents: number
  savingsCents: number
  summary: MonthlySummary
}

export type Settings = {
  currency: string
  appearance: string
  language: string
}

/** Result of the GET_HOME query. */
export type HomeData = {
  months: MonthListItem[]
  settings: Settings
}

export type ItemInput = {
  name: string
  amountCents: number
  direction: Direction
  category: Category
  billingDay?: number | null
  notes?: string | null
  active?: boolean
  paid?: boolean
}

export type TransactionInput = {
  kind: TransactionKind
  name: string
  amountCents: number
  category?: Category | null
  occurredOn: number
  notes?: string | null
  labelName?: string | null
}

export type GoalInput = {
  name: string
  targetCents: number
}

/** Rows for the shared `SearchResults`, already formatted. */
export type SearchRow = {
  id: string
  to: string
  name: string
  hint?: string
  amount?: string
}

export type SearchGroup = {
  key: string
  title: string
  rows: SearchRow[]
}

import i18n from '../i18n'

export function categoryLabel(category: Category): string {
  return i18n.t(`common.category.${category}`)
}

const EXPENSE_CATEGORIES: Category[] = [
  'FOOD',
  'SHOPPING',
  'TRANSPORT',
  'HOME',
  'BILL',
  'ENTERTAINMENT',
  'CAR',
  'TRAVEL',
  'FAMILY',
  'HEALTH',
  'EDUCATION',
  'GROCERIES',
  'GIFTS',
  'SPORT',
  'BEAUTY',
  'WORK',
  'SUBSCRIPTION',
  'DONATIONS',
  'RECONCILIATION',
  'OTHER',
]

const INCOME_CATEGORIES: Category[] = [
  'SALARY',
  'BUSINESS',
  'GIFTS',
  'EXTRA_INCOME',
  'LOAN',
  'PARENTAL_LEAVE',
  'INSURANCE',
  'RECONCILIATION',
  'OTHER',
]

/** In menu order. Gifts, Reconciliation, and Other are in both. */
export function categoriesForDirection(direction: Direction): Category[] {
  return direction === 'INCOME' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export function categoriesForTransactionKind(
  kind: TransactionKind,
): Category[] {
  return kind === 'TRANSFER' ? ['OTHER'] : categoriesForDirection(kind)
}

export function categoriesForBudget(): Category[] {
  return EXPENSE_CATEGORIES
}

export function defaultCategoryForTransactionKind(
  kind: TransactionKind,
): Category {
  return categoriesForTransactionKind(kind)[0] ?? 'OTHER'
}
