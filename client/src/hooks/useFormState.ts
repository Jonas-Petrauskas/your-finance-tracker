import { useState } from 'react'

/** Open state of an add or edit form. `onOpen` runs each time it opens. */
export function useFormState<T>(onOpen?: () => void) {
  const [editing, setEditing] = useState<T | null>(null)
  const [formOpen, setFormOpen] = useState(false)

  function openAdd() {
    setEditing(null)
    setFormOpen(true)
    onOpen?.()
  }

  function openEdit(value: T) {
    setEditing(value)
    setFormOpen(true)
    onOpen?.()
  }

  function closeForm() {
    setEditing(null)
    setFormOpen(false)
  }

  return { editing, formOpen, openAdd, openEdit, closeForm }
}
