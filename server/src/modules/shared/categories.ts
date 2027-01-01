import type { Category } from '../../generated/prisma/index.js'

/** Gifts, Reconciliation, and Other work both ways. Keep in step with the client. */
export const INCOME_CATEGORIES = new Set<Category>([
  'SALARY',
  'BUSINESS',
  'GIFTS',
  'EXTRA_INCOME',
  'LOAN',
  'PARENTAL_LEAVE',
  'INSURANCE',
  'RECONCILIATION',
  'OTHER',
])

export const EXPENSE_CATEGORIES = new Set<Category>([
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
])
