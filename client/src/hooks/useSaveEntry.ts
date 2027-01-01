import { useMutation } from '@apollo/client'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CREATE_ITEM, CREATE_TRANSACTION } from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import { graphqlErrorMessage } from '../lib/format'
import { notifySuccess } from '../lib/notify'
import type { DraftEntry } from '../lib/transactionDraft'
import type { MonthListItem } from '../lib/types'

/** Saves an entry to a month: a transaction, or a scheduled bill if monthly. */
export function useSaveEntry() {
  const { t } = useTranslation()
  const [saveError, setSaveError] = useState<string | null>(null)
  const [createTransaction, transaction] = useMutation(CREATE_TRANSACTION)
  const [createItem, item] = useMutation(CREATE_ITEM)

  /** True when saved. */
  async function saveEntry(month: MonthListItem, entry: DraftEntry) {
    const monthly = entry.repeat === 'MONTHLY'
    const options = {
      variables: { monthId: month.id, input: entry.input },
      refetchQueries: homeAndMonthRefetch(month.year, month.month),
    }
    try {
      setSaveError(null)
      await (monthly ? createItem(options) : createTransaction(options))
      notifySuccess({
        title: t('month.transactions.savedBannerTitle', {
          name: entry.input.name,
        }),
        hint: monthly
          ? t('month.transactions.savedMonthlyHint')
          : t('month.transactions.savedBannerHint'),
      })
      return true
    } catch (err) {
      setSaveError(
        graphqlErrorMessage(
          err,
          monthly ? t('errors.createItem') : t('errors.createTransaction'),
        ),
      )
      return false
    }
  }

  return {
    saving: transaction.loading || item.loading,
    saveError,
    saveEntry,
    clearSaveError: () => setSaveError(null),
  }
}
