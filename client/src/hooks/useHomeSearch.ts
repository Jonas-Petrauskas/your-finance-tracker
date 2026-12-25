import { useQuery } from '@apollo/client'
import { useMemo } from 'react'
import { GET_HOME_SEARCH } from '../graphql/operations'
import { moneyFormatter } from '../lib/format'
import { pickFocusMonth } from '../lib/homePulse'
import {
  indexMonths,
  latestTransactions,
  searchHome,
  type SearchMonth,
} from '../lib/homeSearch'
import { categoryLabel } from '../lib/types'

type SearchData = {
  months: SearchMonth[]
  settings: { currency: string }
}

const LATEST_COUNT = 3

/** Loads every month once search is first opened, then filters on the client. */
export function useHomeSearch(query: string, enabled: boolean) {
  const { data, loading, error, refetch } = useQuery<SearchData>(
    GET_HOME_SEARCH,
    { skip: !enabled, notifyOnNetworkStatusChange: true },
  )
  const months = data?.months
  const currency = data?.settings.currency ?? 'EUR'

  const index = useMemo(
    () =>
      months
        ? indexMonths(months, {
            focusId: pickFocusMonth(months)?.id ?? null,
            categoryName: categoryLabel,
            formattedAmount: moneyFormatter(currency),
          })
        : null,
    [months, currency],
  )

  const results = useMemo(() => {
    if (!months || !index) return null
    if (query.trim()) return searchHome(index, query)
    return {
      transactions: latestTransactions(months, LATEST_COUNT),
      bills: [],
      months: [],
    }
  }, [months, index, query])

  return {
    results,
    currency,
    loading: loading && !data,
    error: Boolean(error) && !loading && !data,
    // A failed retry shows up as `error` again.
    retry: () => void refetch().catch(() => {}),
  }
}
