import { useQuery } from '@apollo/client'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams, useSearchParams } from 'react-router-dom'
import { GET_MONTH } from '../graphql/operations'
import { billDayLabel } from '../lib/homePulse'
import { resolveMonthTab, type MonthTab } from '../lib/monthTab'
import { notifySuccess } from '../lib/notify'
import { clampBillingDay } from '../lib/runway'
import type { Goal, ItemInput, Month, Transaction, TransactionInput } from '../lib/types'
import { computeNetWorthCents } from '../lib/wealth'
import { useItemFormState } from './useItemFormState'
import { useMonthItemActions } from './useMonthItemActions'
import { useMonthTransactionActions } from './useMonthTransactionActions'

type MonthData = {
  monthByDate: Month | null
  settings: { currency: string }
  goals: Goal[]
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

  const rawTab = searchParams.get('tab')
  const tab = resolveMonthTab(rawTab)

  useEffect(() => {
    if (rawTab !== 'plan' && rawTab !== 'bills') return
    setSearchParams({ tab: 'scheduled' }, { replace: true })
  }, [rawTab, setSearchParams])

  function setTab(next: MonthTab) {
    setSearchParams(next === 'overview' ? {} : { tab: next }, { replace: true })
  }

  const form = useItemFormState(setTab)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(
    null,
  )
  const [transactionFormOpen, setTransactionFormOpen] = useState(false)

  const monthRecord = data?.monthByDate ?? null
  const currency = data?.settings.currency ?? 'EUR'
  const items = monthRecord?.items ?? []
  const transactions = monthRecord?.transactions ?? []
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

  function openAddTransaction() {
    setEditingTransaction(null)
    setTransactionFormOpen(true)
    setTab('transactions')
  }

  function openEditTransaction(transaction: Transaction) {
    setEditingTransaction(transaction)
    setTransactionFormOpen(true)
    setTab('transactions')
  }

  function closeTransactionForm() {
    setEditingTransaction(null)
    setTransactionFormOpen(false)
  }

  const transactionActions = useMonthTransactionActions({
    monthId: monthRecord?.id,
    year,
    month,
    editing: editingTransaction,
    onCreated: () => undefined,
    onUpdated: closeTransactionForm,
    onDeletedEditing: closeTransactionForm,
  })

  async function submitItem(input: ItemInput) {
    if (form.editing) {
      const updated = await actions.update(input)
      if (!updated) throw new Error('save-failed')
      return
    }

    const created = await actions.create(input)
    if (!created) throw new Error('save-failed')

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
      title: t('month.scheduled.savedBannerTitle', { name: input.name }),
      hint,
    })
  }

  async function submitTransaction(input: TransactionInput) {
    if (editingTransaction) {
      const updated = await transactionActions.update(input)
      if (!updated) throw new Error('save-failed')
      return
    }

    const created = await transactionActions.create(input)
    if (!created) throw new Error('save-failed')

    notifySuccess({
      title: t('month.transactions.savedBannerTitle', { name: input.name }),
      hint:
        input.kind === 'TRANSFER'
          ? t('month.transactions.transferHint')
          : t('month.transactions.savedBannerHint'),
    })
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
    transactions,
    goals,
    tab,
    setTab,
    form,
    actions,
    transactionFormOpen: transactionFormOpen || editingTransaction != null,
    editingTransaction,
    transactionActions,
    netWorthCents,
    submitItem,
    submitTransaction,
    openAddTransaction,
    openEditTransaction,
    closeTransactionForm,
  }
}
