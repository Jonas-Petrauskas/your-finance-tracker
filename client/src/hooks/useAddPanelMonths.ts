import { useQuery } from '@apollo/client'
import { GET_HOME } from '../graphql/operations'
import { pickFocusMonth } from '../lib/homePulse'
import type { HomeData } from '../lib/types'

/** What the add panel needs: every month, and the one it starts on. */
export function useAddPanelMonths(year: number | null, month: number | null) {
  const { data } = useQuery<HomeData>(GET_HOME)
  const months = data?.months ?? []
  const open = months.find(
    (item) => item.year === year && item.month === month,
  )
  return {
    months,
    focus: open ?? pickFocusMonth(months),
    currency: data?.settings.currency ?? 'EUR',
  }
}
