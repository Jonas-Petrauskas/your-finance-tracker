export type MonthTab =
  | 'scheduled'
  | 'transactions'
  | 'budgets'
  | 'wealth'
  | 'goals'

const MONTH_TABS: readonly MonthTab[] = [
  'scheduled',
  'transactions',
  'budgets',
  'wealth',
  'goals',
]

/** Map `?tab=` values, including old Plan and Bills links. A month opens on Transactions. */
export function resolveMonthTab(value: string | null): MonthTab {
  if (value === 'plan' || value === 'bills') return 'scheduled'
  if (value && (MONTH_TABS as readonly string[]).includes(value)) {
    return value as MonthTab
  }
  return 'transactions'
}
