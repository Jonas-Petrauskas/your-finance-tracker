import { useState } from 'react'
import type { MonthTab } from '../lib/monthTab'
import type { Transaction } from '../lib/types'

export function useTransactionFormState(setTab?: (tab: MonthTab) => void) {
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [showForm, setShowForm] = useState(false)

  const formOpen = showForm || editing != null

  function openAdd() {
    setEditing(null)
    setShowForm(true)
    setTab?.('transactions')
  }

  function openEdit(transaction: Transaction) {
    setEditing(transaction)
    setShowForm(true)
    setTab?.('transactions')
  }

  function closeForm() {
    setEditing(null)
    setShowForm(false)
  }

  return {
    editing,
    formOpen,
    openAdd,
    openEdit,
    closeForm,
  }
}
