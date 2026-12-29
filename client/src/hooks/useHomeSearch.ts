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
import { homeSearchGroups } from '../lib/homeSearchGroups'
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

  const money = useMemo(() => moneyFormatter(currency), [currency])

  const index = useMemo(
    () =>
      months
        ? indexMonths(months, {
            focusId: pickFocusMonth(months)?.id ?? null,
            categoryName: categoryLabel,
            formattedAmount: money,
          })
        : null,
    [months, money],
  )

  const groups = useMemo(() => {
    if (!months || !index) return null
    const searching = query.trim() !== ''
    const results = searching
      ? searchHome(index, query)
      : {
          transactions: latestTransactions(months, LATEST_COUNT),
          bills: [],
          months: [],
        }
    return homeSearchGroups(results, { searching, money })
  }, [months, index, query, money])

  return {
    groups,
    loading: loading && !data,
    error: Boolean(error) && !loading && !data,
    // A failed retry shows up as `error` again.
    retry: () => void refetch().catch(() => {}),
  }
}
