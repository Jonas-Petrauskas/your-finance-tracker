import type { Category, Direction } from '../../generated/prisma/index.js'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../shared/categories.js'

export type ItemInput = {
  name: string
  amountCents: number
  direction: Direction
  category: Category
  billingDay?: number | null
  notes?: string | null
  active?: boolean | null
  paid?: boolean | null
}

function validateBillingDay(billingDay: number | null | undefined) {
  if (billingDay == null) return null
  if (!Number.isInteger(billingDay) || billingDay < 1 || billingDay > 31) {
    throw new Error('Billing day must be an integer from 1 to 31')
  }
  return billingDay
}

function validateCategoryDirection(category: Category, direction: Direction) {
  if (direction === 'EXPENSE' && !EXPENSE_CATEGORIES.has(category)) {
    throw new Error(`${category} can only be used as income`)
  }
  if (direction === 'INCOME' && !INCOME_CATEGORIES.has(category)) {
    throw new Error(`${category} can only be used as an expense`)
  }
}

export function validateItemInput(input: ItemInput) {
  const name = input.name.trim()
  if (!name) throw new Error('Name is required')
  if (!Number.isInteger(input.amountCents) || input.amountCents <= 0) {
    throw new Error('Amount must be a positive integer (cents)')
  }
  validateCategoryDirection(input.category, input.direction)
  return {
    name,
    amountCents: input.amountCents,
    direction: input.direction,
    category: input.category,
    billingDay: validateBillingDay(input.billingDay),
    notes: input.notes?.trim() ? input.notes.trim() : null,
    active: input.active ?? true,
    paid: input.paid ?? false,
  }
}
