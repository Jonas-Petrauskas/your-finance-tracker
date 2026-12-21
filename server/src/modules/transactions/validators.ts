import type { Category, TransactionKind } from '../../generated/prisma/index.js'
import { daysInMonth } from '../../lib/dates.js'
import { validateOptionalLabelName } from '../labels/validators.js'

const INCOME_CATEGORIES = new Set<Category>([
  'INCOME',
  'SALARY',
  'GOVERNMENT',
  'OTHER',
])
const EXPENSE_CATEGORIES = new Set<Category>([
  'FOOD',
  'DRINKS',
  'TRANSPORT',
  'SHOPPING',
  'HEALTH',
  'ENTERTAINMENT',
  'OTHER',
])

export type TransactionInput = {
  kind: TransactionKind
  name: string
  amountCents: number
  category?: Category | null
  occurredOn: number
  notes?: string | null
  labelName?: string | null
}

function defaultCategory(kind: TransactionKind): Category {
  if (kind === 'INCOME') return 'INCOME'
  if (kind === 'EXPENSE') return 'OTHER'
  return 'OTHER'
}

function validateCategory(kind: TransactionKind, category: Category) {
  if (kind === 'TRANSFER') {
    if (category !== 'OTHER') {
      throw new Error('Transfers use the Other category')
    }
    return
  }
  if (kind === 'INCOME' && !INCOME_CATEGORIES.has(category)) {
    throw new Error(`${category} cannot be used as income`)
  }
  if (kind === 'EXPENSE' && !EXPENSE_CATEGORIES.has(category)) {
    throw new Error(`${category} cannot be used as an expense`)
  }
}

export function validateTransactionInput(
  input: TransactionInput,
  year: number,
  month: number,
) {
  const name = input.name.trim()
  if (!name) throw new Error('Name is required')
  if (!Number.isInteger(input.amountCents) || input.amountCents <= 0) {
    throw new Error('Amount must be a positive integer (cents)')
  }

  const lastDay = daysInMonth(year, month)
  if (
    !Number.isInteger(input.occurredOn) ||
    input.occurredOn < 1 ||
    input.occurredOn > lastDay
  ) {
    throw new Error(`Day must be an integer from 1 to ${lastDay}`)
  }

  const category = input.category ?? defaultCategory(input.kind)
  validateCategory(input.kind, category)

  return {
    kind: input.kind,
    name,
    amountCents: input.amountCents,
    category,
    occurredOn: input.occurredOn,
    notes: input.notes?.trim() ? input.notes.trim() : null,
    labelName: validateOptionalLabelName(input.labelName),
  }
}
