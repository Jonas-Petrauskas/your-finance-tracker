import { useQuery } from '@apollo/client'
import { GET_HOME } from '../graphql/operations'
import type { MonthListItem, MonthlySummary } from '../lib/types'

type HomeData = {
  months: MonthListItem[]
}

const SAME_THRESHOLD_CENTS = 100 // €1 — treat as "about the same"

function sortMonths(months: MonthListItem[]) {
  return [...months].sort((a, b) =>
    a.year === b.year ? a.month - b.month : a.year - b.year,
  )
}

export type SpendCompareTone = 'more' | 'less' | 'same'

export type SpendVsPrevious = {
  loading: boolean
  hasPrevious: boolean
  previousLabel: string | null
  previousShortLabel: string | null
  previousExpenseCents: number | null
  currentExpenseCents: number
  expenseDeltaCents: number
  tone: SpendCompareTone
  ofIncomePct: number | null
}

function shortMonthLabel(label: string) {
  return label.split(' ')[0] ?? label
}

export function useSpendVsPreviousMonth(
  year: number,
  month: number,
  summary: MonthlySummary,
): SpendVsPrevious {
  const { data, loading } = useQuery<HomeData>(GET_HOME)
  const ordered = sortMonths(data?.months ?? [])
  const index = ordered.findIndex((m) => m.year === year && m.month === month)
  const previous = index > 0 ? ordered[index - 1]! : null

  const expenseDeltaCents = previous
    ? summary.expenseCents - previous.summary.expenseCents
    : 0

  let tone: SpendCompareTone = 'same'
  if (previous) {
    if (Math.abs(expenseDeltaCents) < SAME_THRESHOLD_CENTS) tone = 'same'
    else if (expenseDeltaCents > 0) tone = 'more'
    else tone = 'less'
  }

  const ofIncomePct =
    summary.incomeCents > 0
      ? Math.min(
          999,
          Math.round((summary.expenseCents / summary.incomeCents) * 100),
        )
      : null

  return {
    loading,
    hasPrevious: previous != null,
    previousLabel: previous?.label ?? null,
    previousShortLabel: previous ? shortMonthLabel(previous.label) : null,
    previousExpenseCents: previous?.summary.expenseCents ?? null,
    currentExpenseCents: summary.expenseCents,
    expenseDeltaCents,
    tone,
    ofIncomePct,
  }
}
