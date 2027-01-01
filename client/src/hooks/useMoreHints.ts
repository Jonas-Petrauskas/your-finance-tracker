import { useQuery } from '@apollo/client'
import { GET_MONTH } from '../graphql/operations'
import { formatMoney } from '../lib/format'
import { moreHints } from '../lib/moreHints'
import type { Goal, Month } from '../lib/types'

type MonthData = {
  monthByDate: Month | null
  settings: { currency: string }
  goals: Goal[]
}

/** The More sheet's live lines, loaded once it opens. Null until then. */
export function useMoreHints(
  open: boolean,
  year: number | null,
  month: number | null,
) {
  const { data } = useQuery<MonthData>(GET_MONTH, {
    variables: { year, month },
    skip: !open || year == null || month == null,
  })
  if (!data?.monthByDate) return null
  return moreHints(data.monthByDate, data.goals, (cents) =>
    formatMoney(cents, data.settings.currency),
  )
}
