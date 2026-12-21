import { useState } from 'react'
import type { MonthTab } from '../lib/monthTab'
import type { RecurringItem } from '../lib/types'

export type { MonthTab }

export function useItemFormState(setTab?: (tab: MonthTab) => void) {
  const [editing, setEditing] = useState<RecurringItem | null>(null)
  const [showForm, setShowForm] = useState(false)

  const formOpen = showForm || editing != null

  function openAdd(options?: { tab?: MonthTab }) {
    setEditing(null)
    setShowForm(true)
    setTab?.(options?.tab ?? 'scheduled')
  }

  function openEdit(item: RecurringItem) {
    setEditing(item)
    setShowForm(true)
    setTab?.('scheduled')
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
    setShowForm,
  }
}
