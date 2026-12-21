import { useState } from 'react'
import type { CategoryBudget } from '../lib/types'

export type BudgetEditing =
  | { kind: 'month'; amountCents: number }
  | {
      kind: 'category'
      id: string
      category: CategoryBudget['category']
      amountCents: number
    }

export function useBudgetFormState() {
  const [editing, setEditing] = useState<BudgetEditing | null>(null)
  const [showForm, setShowForm] = useState(false)

  const formOpen = showForm || editing != null

  function openAdd() {
    setEditing(null)
    setShowForm(true)
  }

  function openEdit(next: BudgetEditing) {
    setEditing(next)
    setShowForm(true)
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
