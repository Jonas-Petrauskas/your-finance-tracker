import type { StreamFact } from './moneyStream'

/** Made-up month on the landing page. The page labels it as an example. */
const INCOME_CENTS = 290_000
const EXPENSE_CENTS = 72_000

export const LANDING_EXAMPLE = {
  currency: 'EUR',
  incomeCents: INCOME_CENTS,
  expenseCents: EXPENSE_CENTS,
}

export const LANDING_FACTS: { id: StreamFact; amountCents: number }[] = [
  { id: 'in', amountCents: INCOME_CENTS },
  { id: 'left', amountCents: INCOME_CENTS - EXPENSE_CENTS },
  { id: 'out', amountCents: EXPENSE_CENTS },
]
