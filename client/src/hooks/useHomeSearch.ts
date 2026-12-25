import { useQuery } from '@apollo/client'
import { useMemo } from 'react'
import { GET_HOME_SEARCH } from '../graphql/operations'
import { formatMoney } from '../lib/format'
import { pickFocusMonth } from '../lib/homePulse'
import { latestTransactions, searchHome, type SearchMonth } from '../lib/homeSearch'
import { categoryLabel, type MonthListItem } from '../lib/types'

type SearchData = {
  months: Array<SearchMonth & MonthListItem>
  settings: { currency: string }
}

const LATEST_COUNT = 3

/** Loads every month once search is first opened, then filters on the client. */
export function useHomeSearch(query: string, enabled: boolean) {
  const { data, loading, error, refetch } = useQuery<SearchData>(
    GET_HOME_SEARCH,
    { skip: !enabled },
  )
  const months = data?.months
  const currency = data?.settings.currency ?? 'EUR'

  const results = useMemo(() => {
    if (!months) return null
    if (!query.trim()) {
      return {
        transactions: latestTransactions(months, LATEST_COUNT),
        bills: [],
        months: [],
      }
    }
    return searchHome(months, {
      query,
      focusId: pickFocusMonth(months)?.id ?? null,
      categoryName: categoryLabel,
      formattedAmount: (cents) => formatMoney(cents, currency),
    })
  }, [months, query, currency])

  return {
    results,
    currency,
    loading: loading && !data,
    error: Boolean(error) && !data,
    retry: () => void refetch(),
  }
}
