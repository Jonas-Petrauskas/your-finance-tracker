import { useQuery } from '@apollo/client'
import { GET_HOME, GET_MONTH } from '../graphql/operations'
import {
  buildHomePulse,
  pickFocusMonth,
  type HomePulseSnapshot,
} from '../lib/homePulse'
import type { Month, MonthListItem } from '../lib/types'

type HomeData = {
  months: MonthListItem[]
  settings: { currency: string }
}

type MonthData = {
  monthByDate: Month | null
}

export type HomePulseState = {
  loading: boolean
  currency: string
  focus: MonthListItem | null
  pulse: HomePulseSnapshot | null
  items: Month['items']
  transactions: Month['transactions']
}

export function useHomePulse(): HomePulseState {
  const home = useQuery<HomeData>(GET_HOME)
  const months = home.data?.months ?? []
  const currency = home.data?.settings.currency ?? 'EUR'
  const focus = pickFocusMonth(months)

  const detail = useQuery<MonthData>(GET_MONTH, {
    variables: { year: focus?.year ?? 0, month: focus?.month ?? 0 },
    skip: focus == null,
  })

  const loading =
    home.loading || (focus != null && detail.loading && !detail.data)

  if (!focus) {
    return {
      loading: home.loading,
      currency,
      focus: null,
      pulse: null,
      items: [],
      transactions: [],
    }
  }

  const monthRecord = detail.data?.monthByDate
  const items = monthRecord?.items
  if (items == null && (detail.loading || detail.error)) {
    return {
      loading,
      currency,
      focus,
      pulse: null,
      items: [],
      transactions: [],
    }
  }

  // While first fetch in flight, avoid a flash of empty unpaid — wait for items.
  if (items == null) {
    return {
      loading: true,
      currency,
      focus,
      pulse: null,
      items: [],
      transactions: [],
    }
  }

  return {
    loading: false,
    currency,
    focus,
    pulse: buildHomePulse({ focus, items }),
    items,
    transactions: monthRecord?.transactions ?? [],
  }
}
