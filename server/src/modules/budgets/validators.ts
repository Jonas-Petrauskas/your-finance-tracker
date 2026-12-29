import type { Category } from '../../generated/prisma/index.js'

const BUDGET_CATEGORIES = new Set<Category>([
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
])

export function validateBudgetAmount(amountCents: number) {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    throw new Error('Cap must be a positive integer (cents)')
  }
  return amountCents
}

export function validateBudgetCategory(category: Category) {
  if (!BUDGET_CATEGORIES.has(category)) {
    throw new Error(`${category} cannot have a spend cap`)
  }
  return category
}
