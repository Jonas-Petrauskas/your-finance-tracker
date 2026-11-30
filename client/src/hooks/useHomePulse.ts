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
  pulse: HomePulseSnapshot | null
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
    return { loading: home.loading, currency, pulse: null }
  }

  const items = detail.data?.monthByDate?.items
  if (items == null && (detail.loading || detail.error)) {
    return { loading, currency, pulse: null }
  }

  // While first fetch in flight, avoid a flash of empty unpaid — wait for items.
  if (items == null) {
    return { loading: true, currency, pulse: null }
  }

  return {
    loading: false,
    currency,
    pulse: buildHomePulse({ focus, items }),
  }
}
