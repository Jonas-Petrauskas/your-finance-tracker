import { useQuery } from '@apollo/client'
import { useTranslation } from 'react-i18next'
import { useParams, useSearchParams } from 'react-router-dom'
import { GET_MONTH } from '../graphql/operations'
import { billDayLabel } from '../lib/homePulse'
import { notifySuccess } from '../lib/notify'
import { clampBillingDay } from '../lib/runway'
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
  const { t, i18n } = useTranslation()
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

  const netWorthCents = computeNetWorthCents(
    monthRecord?.bankBalanceCents ?? 0,
    monthRecord?.savingsCents ?? 0,
  )

  async function submitItem(input: ItemInput) {
    if (form.editing) {
      await actions.update(input)
      return
    }

    const intent = form.intent
    const created = await actions.create(input)
    if (!created) return

    if (intent === 'bill') {
      const hint =
        input.billingDay != null
          ? t('month.bills.savedBannerHintDated', {
              date: billDayLabel(
                year,
                month,
                clampBillingDay(input.billingDay, year, month),
                i18n.language,
              ),
            })
          : t('month.bills.savedBannerHintUndated')
      notifySuccess({
        title: t('month.bills.savedBannerTitle', { name: input.name }),
        hint,
      })
      return
    }

    if (intent === 'plan') {
      const monthName = new Intl.DateTimeFormat(i18n.language, {
        month: 'long',
      }).format(new Date(year, month - 1, 1))
      notifySuccess({
        title: t('month.plan.savedBannerTitle'),
        hint: t('month.plan.savedBannerHint', {
          name: input.name,
          month: monthName,
        }),
      })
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
  }
}
