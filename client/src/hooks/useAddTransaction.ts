import { useQuery } from '@apollo/client'
import { useState } from 'react'
import { GET_LABELS } from '../graphql/operations'
import {
  draftToEntry,
  isDraftChanged,
  newTransactionDraft,
  withKind,
  type TransactionDraft,
} from '../lib/transactionDraft'
import type { Direction, Label, MonthListItem } from '../lib/types'
import { useSaveEntry } from './useSaveEntry'

type Options = {
  open: boolean
  focus: MonthListItem
  months: MonthListItem[]
  onClose: () => void
}

/** The add panel's entry: what is typed, what is missing, saving and leaving. */
export function useAddTransaction({ open, focus, months, onClose }: Options) {
  const { saving, saveError, saveEntry, clearSaveError } = useSaveEntry()
  const { data } = useQuery<{ labels: Label[] }>(GET_LABELS, { skip: !open })
  const [blank, setBlank] = useState(() =>
    newTransactionDraft(focus.year, focus.month),
  )
  const [draft, setDraft] = useState(blank)
  const [amountMissing, setAmountMissing] = useState(false)
  const [askDiscard, setAskDiscard] = useState(false)
  const [wasOpen, setWasOpen] = useState(open)
  const entry = draftToEntry(draft)

  // Each opening starts clean. The old entry stays visible while sliding out.
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      const next = newTransactionDraft(focus.year, focus.month)
      setBlank(next)
      setDraft(next)
      setAmountMissing(false)
      clearSaveError()
    }
  }

  function change(patch: Partial<TransactionDraft>) {
    setDraft((current) => ({ ...current, ...patch }))
    if (patch.amount !== undefined) setAmountMissing(false)
  }

  function chooseKind(kind: Direction) {
    setDraft((current) => withKind(current, kind))
  }

  function requestClose() {
    if (saving) return
    if (isDraftChanged(draft, blank)) setAskDiscard(true)
    else onClose()
  }

  function discard() {
    setAskDiscard(false)
    onClose()
  }

  /** False when the amount is missing, so the form can move focus there. */
  function save() {
    setAmountMissing(entry === null)
    if (!entry) return false
    const month = months.find(
      (item) =>
        item.year === draft.date.year && item.month === draft.date.month,
    )
    if (!saving) {
      void saveEntry(month ?? focus, entry).then((saved) => {
        if (saved) onClose()
      })
    }
    return true
  }

  return {
    draft,
    amountMissing,
    ready: entry !== null,
    labels: (data?.labels ?? []).map((label) => label.name),
    saving,
    saveError,
    askDiscard,
    change,
    chooseKind,
    save,
    requestClose,
    discard,
    stay: () => setAskDiscard(false),
  }
}
