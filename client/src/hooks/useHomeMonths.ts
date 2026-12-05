import { useMutation, useQuery } from '@apollo/client'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { MonthsAddedNotice } from '../components/Home/shared/MonthsAddedBanner'
import type { MonthsDeletedNotice } from '../components/Home/shared/MonthsDeletedBanner'
import {
  CREATE_NEXT_MONTH,
  DELETE_MONTH,
  GET_HOME,
} from '../graphql/operations'
import { graphqlErrorMessage } from '../lib/format'
import type { MonthListItem } from '../lib/types'

type HomeData = {
  months: MonthListItem[]
  settings: { currency: string }
}

export function useHomeMonths() {
  const { t } = useTranslation()
  const { data, loading, error } = useQuery<HomeData>(GET_HOME)
  const [actionError, setActionError] = useState<string | null>(null)
  const [monthAddedNotice, setMonthAddedNotice] =
    useState<MonthsAddedNotice | null>(null)
  const [monthDeletedNotice, setMonthDeletedNotice] =
    useState<MonthsDeletedNotice | null>(null)
  const [createNextMonth, { loading: creating }] = useMutation(
    CREATE_NEXT_MONTH,
    { refetchQueries: [{ query: GET_HOME }] },
  )
  const [deleteMonth] = useMutation(DELETE_MONTH, {
    refetchQueries: [{ query: GET_HOME }],
  })

  useEffect(() => {
    if (!monthAddedNotice) return
    const timer = window.setTimeout(() => setMonthAddedNotice(null), 3600)
    return () => window.clearTimeout(timer)
  }, [monthAddedNotice])

  useEffect(() => {
    if (!monthDeletedNotice) return
    const timer = window.setTimeout(() => setMonthDeletedNotice(null), 3600)
    return () => window.clearTimeout(timer)
  }, [monthDeletedNotice])

  const currency = data?.settings.currency ?? 'EUR'
  const months = data?.months ?? []

  async function addNextMonth() {
    try {
      setActionError(null)
      const result = await createNextMonth()
      const created = result.data?.createNextMonth as MonthListItem | undefined
      if (created) {
        setMonthDeletedNotice(null)
        setMonthAddedNotice({
          label: created.label,
          year: created.year,
          month: created.month,
        })
      }
    } catch (err) {
      setActionError(
        graphqlErrorMessage(err, t('errors.createNextMonth')),
      )
    }
  }

  async function removeMonth(month: MonthListItem) {
    try {
      setActionError(null)
      await deleteMonth({ variables: { id: month.id } })
      setMonthAddedNotice(null)
      setMonthDeletedNotice({ label: month.label })
    } catch (err) {
      setActionError(graphqlErrorMessage(err, t('errors.deleteMonth')))
    }
  }

  return {
    months,
    currency,
    loading,
    error: Boolean(error),
    hasData: Boolean(data),
    actionError,
    creating,
    addNextMonth,
    removeMonth,
    monthAddedNotice,
    monthDeletedNotice,
  }
}
