import { useState } from 'react'
import type { Goal } from '../lib/types'

export function useGoalFormState() {
  const [editing, setEditing] = useState<Goal | null>(null)
  const [showForm, setShowForm] = useState(false)

  const formOpen = showForm || editing != null

  function openAdd() {
    setEditing(null)
    setShowForm(true)
  }

  function openEdit(goal: Goal) {
    setEditing(goal)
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
