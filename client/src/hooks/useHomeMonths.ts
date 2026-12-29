import { useMutation, useQuery } from '@apollo/client'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CREATE_NEXT_MONTH,
  DELETE_MONTH,
  GET_HOME,
} from '../graphql/operations'
import { graphqlErrorMessage } from '../lib/format'
import { monthName } from '../lib/homePulse'
import { notifySuccess } from '../lib/notify'
import type { HomeData, MonthListItem } from '../lib/types'

type HighlightedMonth = {
  year: number
  month: number
}

export function useHomeMonths() {
  const { t, i18n } = useTranslation()
  const { data, loading, error, refetch } = useQuery<HomeData>(GET_HOME)
  const [actionError, setActionError] = useState<string | null>(null)
  const [highlightedMonth, setHighlightedMonth] =
    useState<HighlightedMonth | null>(null)
  const [createNextMonth, { loading: creating }] = useMutation(
    CREATE_NEXT_MONTH,
    { refetchQueries: [{ query: GET_HOME }] },
  )
  const [deleteMonth] = useMutation(DELETE_MONTH, {
    refetchQueries: [{ query: GET_HOME }],
  })

  useEffect(() => {
    if (!highlightedMonth) return
    const timer = window.setTimeout(() => setHighlightedMonth(null), 3600)
    return () => window.clearTimeout(timer)
  }, [highlightedMonth])

  const currency = data?.settings.currency ?? 'EUR'
  const months = data?.months ?? []

  async function addNextMonth() {
    try {
      setActionError(null)
      const result = await createNextMonth()
      const created = result.data?.createNextMonth as MonthListItem | undefined
      if (created) {
        notifySuccess({
          title: t('home.savedBannerTitle', { label: created.label }),
          hint: t('home.savedBannerHint', {
            month: monthName(created.year, created.month, i18n.language),
          }),
        })
        setHighlightedMonth({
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
      setHighlightedMonth(null)
      notifySuccess({
        title: t('home.deletedBannerTitle', { label: month.label }),
      })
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
    highlightedMonth,
    refetch,
  }
}
