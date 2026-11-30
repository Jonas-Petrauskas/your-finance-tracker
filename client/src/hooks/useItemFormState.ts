import { useState } from 'react'
import type { ItemFormIntent } from '../components/ui/ItemForm'
import type { RecurringItem } from '../lib/types'

export type MonthTab = 'overview' | 'plan' | 'bills' | 'wealth' | 'goals'

export function useItemFormState(setTab?: (tab: MonthTab) => void) {
  const [editing, setEditing] = useState<RecurringItem | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [intent, setIntent] = useState<ItemFormIntent>('plan')

  const formOpen = showForm || editing != null

  function openAdd(options?: { tab?: MonthTab; intent?: ItemFormIntent }) {
    setEditing(null)
    setIntent(options?.intent ?? 'plan')
    setShowForm(true)
    setTab?.(options?.tab ?? 'plan')
  }

  function openEdit(item: RecurringItem) {
    setEditing(item)
    setIntent('plan')
    setShowForm(true)
    setTab?.('plan')
  }

  function closeForm() {
    setEditing(null)
    setShowForm(false)
    setIntent('plan')
  }

  return {
    editing,
    formOpen,
    intent,
    openAdd,
    openEdit,
    closeForm,
    setShowForm,
  }
}
