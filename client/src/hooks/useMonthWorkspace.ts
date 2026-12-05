import { useQuery } from '@apollo/client'
import { useCallback, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import type { BillsSavedNotice } from '../components/Month/sections/BillsSavedBanner'
import type { PlanSavedNotice } from '../components/Month/sections/PlanSavedBanner'
import { GET_MONTH } from '../graphql/operations'
import type { Goal, ItemInput, Month } from '../lib/types'
import { computeNetWorthCents } from '../lib/wealth'
import { useItemFormState, type MonthTab } from './useItemFormState'
import { useMonthItemActions } from './useMonthItemActions'

type MonthData = {
  monthByDate: Month | null
  settings: { currency: string }
  goals: Goal[]
}

const MONTH_TABS: readonly MonthTab[] = [
  'overview',
  'plan',
  'bills',
  'wealth',
  'goals',
]

function tabFromSearch(value: string | null): MonthTab | null {
  if (value && (MONTH_TABS as readonly string[]).includes(value)) {
    return value as MonthTab
  }
  return null
}

export function useMonthWorkspace() {
  const params = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const year = Number(params.year)
  const month = Number(params.month)
  const valid = Number.isInteger(year) && Number.isInteger(month)

  const { data, loading, error } = useQuery<MonthData>(GET_MONTH, {
    variables: { year, month },
    skip: !valid,
  })

  const tab = tabFromSearch(searchParams.get('tab')) ?? 'overview'

  function setTab(next: MonthTab) {
    setSearchParams(
      next === 'overview' ? {} : { tab: next },
      { replace: true },
    )
  }

  const form = useItemFormState(setTab)
  const [billSavedNotice, setBillSavedNotice] =
    useState<BillsSavedNotice | null>(null)
  const [planSavedNotice, setPlanSavedNotice] =
    useState<PlanSavedNotice | null>(null)

  const clearBillSavedNotice = useCallback(() => {
    setBillSavedNotice(null)
  }, [])

  const clearPlanSavedNotice = useCallback(() => {
    setPlanSavedNotice(null)
  }, [])

  const monthRecord = data?.monthByDate ?? null
  const currency = data?.settings.currency ?? 'EUR'
  const items = monthRecord?.items ?? []
  const expenses = items.filter((item) => item.direction === 'EXPENSE')
  const incomes = items.filter((item) => item.direction === 'INCOME')
  const goals = data?.goals ?? []

  const actions = useMonthItemActions({
    monthId: monthRecord?.id,
    year,
    month,
    editing: form.editing,
    onCreated: form.closeForm,
    onUpdated: form.closeForm,
    onDeletedEditing: form.closeForm,
  })

  const netWorthCents = computeNetWorthCents(monthRecord?.bankBalanceCents ?? 0)

  async function submitItem(input: ItemInput) {
    if (form.editing) {
      await actions.update(input)
      return
    }

    const intent = form.intent
    const created = await actions.create(input)
    if (!created) return

    if (intent === 'bill') {
      setBillSavedNotice({
        name: input.name,
        billingDay: input.billingDay ?? null,
      })
      return
    }

    if (intent === 'plan') {
      setPlanSavedNotice({ name: input.name })
    }
  }

  return {
    year,
    month,
    valid,
    loading,
    error: Boolean(error),
    hasData: Boolean(data),
    monthRecord,
    currency,
    items,
    expenses,
    incomes,
    goals,
    tab,
    setTab,
    form,
    actions,
    netWorthCents,
    submitItem,
    billSavedNotice,
    clearBillSavedNotice,
    planSavedNotice,
    clearPlanSavedNotice,
  }
}
