import { capProgress } from './budgetProgress'
import type { Goal, Month } from './types'
import { computeNetWorthCents, coveredPct } from './wealth'

/** A translation key under `home.more` with its values. */
export type MoreHint = {
  key: string
  values?: Record<string, string | number>
}

type HintMonth = Pick<
  Month,
  'bankBalanceCents' | 'savingsCents' | 'monthCapCents' | 'budgets' | 'summary'
>

function budgetsHint(month: HintMonth, money: (cents: number) => string) {
  if (month.monthCapCents != null) {
    const { leftCents, over } = capProgress(
      month.summary.expenseCents,
      month.monthCapCents,
    )
    return {
      key: over ? 'budgetsOver' : 'budgetsLeft',
      values: { amount: money(Math.abs(leftCents)) },
    }
  }
  const count = month.budgets.length
  return count ? { key: 'budgetsCount', values: { count } } : { key: 'budgetsNone' }
}

function goalsHint(goals: Goal[], availableCents: number): MoreHint {
  if (goals.length === 0) return { key: 'goalsNone' }
  if (goals.length === 1) {
    return {
      key: 'goalsOne',
      values: { pct: coveredPct(availableCents, goals[0].targetCents) },
    }
  }
  return {
    key: 'goalsMany',
    values: {
      total: goals.length,
      covered: goals.filter((goal) => goal.targetCents <= availableCents).length,
    },
  }
}

/** One short live line per page in the phone More sheet. */
export function moreHints(
  month: HintMonth,
  goals: Goal[],
  money: (cents: number) => string,
): Record<'budgets' | 'wealth' | 'goals', MoreHint> {
  const onHand = computeNetWorthCents(month.bankBalanceCents, month.savingsCents)
  return {
    budgets: budgetsHint(month, money),
    wealth: { key: 'wealthOnHand', values: { amount: money(onHand) } },
    goals: goalsHint(goals, onHand),
  }
}
