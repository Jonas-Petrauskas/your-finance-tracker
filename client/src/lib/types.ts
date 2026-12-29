export type Direction = 'INCOME' | 'EXPENSE'
export type TransactionKind = 'INCOME' | 'EXPENSE' | 'TRANSFER'
export type Category =
  | 'SUBSCRIPTION'
  | 'RENT'
  | 'BILL'
  | 'BANK'
  | 'GOVERNMENT'
  | 'OTHER'
  | 'INCOME'
  | 'SALARY'
  | 'FOOD'
  | 'DRINKS'
  | 'TRANSPORT'
  | 'SHOPPING'
  | 'HEALTH'
  | 'ENTERTAINMENT'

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

const SCHEDULED_EXPENSE_CATEGORIES: Category[] = [
  'SUBSCRIPTION',
  'RENT',
  'BILL',
  'BANK',
  'OTHER',
]

const INCOME_CATEGORIES: Category[] = ['INCOME', 'SALARY', 'GOVERNMENT', 'OTHER']

const TRANSACTION_EXPENSE_CATEGORIES: Category[] = [
  'FOOD',
  'DRINKS',
  'TRANSPORT',
  'SHOPPING',
  'HEALTH',
  'ENTERTAINMENT',
  'OTHER',
]

export function categoriesForDirection(direction: Direction): Category[] {
  return direction === 'INCOME'
    ? INCOME_CATEGORIES
    : SCHEDULED_EXPENSE_CATEGORIES
}

export function categoriesForTransactionKind(
  kind: TransactionKind,
): Category[] {
  if (kind === 'INCOME') return INCOME_CATEGORIES
  if (kind === 'EXPENSE') return TRANSACTION_EXPENSE_CATEGORIES
  return ['OTHER']
}

const BUDGET_CATEGORIES: Category[] = [
  'SUBSCRIPTION',
  'RENT',
  'BILL',
  'BANK',
  'FOOD',
  'DRINKS',
  'TRANSPORT',
  'SHOPPING',
  'HEALTH',
  'ENTERTAINMENT',
  'OTHER',
]

export function categoriesForBudget(): Category[] {
  return BUDGET_CATEGORIES
}

export function defaultCategoryForTransactionKind(
  kind: TransactionKind,
): Category {
  if (kind === 'INCOME') return 'INCOME'
  if (kind === 'EXPENSE') return 'FOOD'
  return 'OTHER'
}

export function defaultDirectionForCategory(category: Category): Direction {
  if (category === 'INCOME' || category === 'SALARY' || category === 'GOVERNMENT') {
    return 'INCOME'
  }
  return 'EXPENSE'
}
