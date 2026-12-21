import { useMutation } from '@apollo/client'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CREATE_TRANSACTION, GET_HOME } from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import { graphqlErrorMessage } from '../lib/format'
import { notifySuccess } from '../lib/notify'
import type { MonthListItem, TransactionInput } from '../lib/types'

export function useAddMonthTransaction(focus: MonthListItem | null) {
  const { t } = useTranslation()
  const [addError, setAddError] = useState<string | null>(null)
  const [createTransaction, { loading: saving }] = useMutation(
    CREATE_TRANSACTION,
    {
      refetchQueries: focus
        ? homeAndMonthRefetch(focus.year, focus.month)
        : [{ query: GET_HOME }],
    },
  )

  async function submitAdd(input: TransactionInput) {
    if (!focus) return
    try {
      setAddError(null)
      await createTransaction({
        variables: { monthId: focus.id, input },
      })
      notifySuccess({
        title: t('month.transactions.savedBannerTitle', { name: input.name }),
        hint:
          input.kind === 'TRANSFER'
            ? t('month.transactions.transferHint')
            : t('month.transactions.savedBannerHint'),
      })
    } catch (err) {
      setAddError(graphqlErrorMessage(err, t('errors.createTransaction')))
      throw err
    }
  }

  return { saving, addError, submitAdd }
}
