import type { StreamFact } from './moneyStream'

/** Made-up month that the landing page stream shows. */
const INCOME_CENTS = 290_000
const EXPENSE_CENTS = 72_000

export const LANDING_EXAMPLE = {
  currency: 'EUR',
  incomeCents: INCOME_CENTS,
  expenseCents: EXPENSE_CENTS,
}

/** In counts first. The others wait until the stream has reached them. */
export const LANDING_FACTS: {
  id: StreamFact
  amountCents: number
  delayMs: number
}[] = [
  { id: 'in', amountCents: INCOME_CENTS, delayMs: 300 },
  { id: 'left', amountCents: INCOME_CENTS - EXPENSE_CENTS, delayMs: 1000 },
  { id: 'out', amountCents: EXPENSE_CENTS, delayMs: 1000 },
]
