import { useMutation } from '@apollo/client'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CREATE_TRANSACTION,
  DELETE_TRANSACTION,
  UPDATE_TRANSACTION,
} from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'
import { graphqlErrorMessage } from '../lib/format'
import type { Transaction, TransactionInput } from '../lib/types'

type Options = {
  monthId: string | undefined
  year: number
  month: number
  editing: Transaction | null
  onCreated?: () => void
  onUpdated?: () => void
  onDeletedEditing?: () => void
}

export function useMonthTransactionActions({
  monthId,
  year,
  month,
  editing,
  onCreated,
  onUpdated,
  onDeletedEditing,
}: Options) {
  const { t } = useTranslation()
  const [formError, setFormError] = useState<string | null>(null)
  const refetch = homeAndMonthRefetch(year, month)

  const [createTransaction, { loading: creating }] = useMutation(
    CREATE_TRANSACTION,
    { refetchQueries: refetch },
  )
  const [updateTransaction, { loading: updating }] = useMutation(
    UPDATE_TRANSACTION,
    { refetchQueries: refetch },
  )
  const [deleteTransaction] = useMutation(DELETE_TRANSACTION, {
    refetchQueries: refetch,
  })

  async function create(input: TransactionInput): Promise<boolean> {
    if (!monthId) return false
    try {
      setFormError(null)
      await createTransaction({ variables: { monthId, input } })
      onCreated?.()
      return true
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.createTransaction')))
      return false
    }
  }

  async function update(input: TransactionInput): Promise<boolean> {
    if (!editing) return false
    try {
      setFormError(null)
      await updateTransaction({ variables: { id: editing.id, input } })
      onUpdated?.()
      return true
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.updateTransaction')))
      return false
    }
  }

  async function remove(transaction: Transaction) {
    try {
      setFormError(null)
      await deleteTransaction({ variables: { id: transaction.id } })
      if (editing?.id === transaction.id) onDeletedEditing?.()
    } catch (err) {
      setFormError(graphqlErrorMessage(err, t('errors.deleteTransaction')))
    }
  }

  return {
    formError,
    creating,
    updating,
    create,
    update,
    remove,
  }
}
