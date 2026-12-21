export type Direction = 'INCOME' | 'EXPENSE'
export type Category =
  | 'SUBSCRIPTION'
  | 'RENT'
  | 'BILL'
  | 'BANK'
  | 'GOVERNMENT'
  | 'OTHER'
  | 'INCOME'
  | 'SALARY'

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
  oneOff: boolean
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
  items: RecurringItem[]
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
  oneOff?: boolean
}

export type GoalInput = {
  name: string
  targetCents: number
}

import i18n from '../i18n'

export function categoryLabel(category: Category): string {
  return i18n.t(`common.category.${category}`)
}

const EXPENSE_CATEGORIES: Category[] = [
  'SUBSCRIPTION',
  'RENT',
  'BILL',
  'BANK',
  'OTHER',
]

const INCOME_CATEGORIES: Category[] = ['INCOME', 'SALARY', 'GOVERNMENT', 'OTHER']

export function categoriesForDirection(direction: Direction): Category[] {
  return direction === 'INCOME' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export function defaultDirectionForCategory(category: Category): Direction {
  if (category === 'INCOME' || category === 'SALARY' || category === 'GOVERNMENT') {
    return 'INCOME'
  }
  if (category === 'OTHER') return 'EXPENSE'
  return 'EXPENSE'
}
