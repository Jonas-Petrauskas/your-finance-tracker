import type { Category } from '../../generated/prisma/index.js'
import { EXPENSE_CATEGORIES } from '../shared/categories.js'

export function validateBudgetAmount(amountCents: number) {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    throw new Error('Cap must be a positive integer (cents)')
  }
  return amountCents
}

export function validateBudgetCategory(category: Category) {
  if (!EXPENSE_CATEGORIES.has(category)) {
    throw new Error(`${category} cannot have a spend cap`)
  }
  return category
}
