import { useRef } from 'react'
import { useAddMonthTransaction } from '../../../hooks/useAddMonthTransaction'
import type { MonthListItem } from '../../../lib/types'
import { Modal } from '../../ui/Modal'
import { TransactionForm } from '../../ui/TransactionForm'

type Props = {
  open: boolean
  focus: MonthListItem
  currency: string
  onClose: () => void
}

/** Smart: adds a transaction to the focus month from pages outside it. */
export function AddTransactionModal({ open, focus, currency, onClose }: Props) {
  const closeRef = useRef(onClose)
  const { saving, addError, submitAdd } = useAddMonthTransaction(focus)

  return (
    <Modal open={open} onClose={() => closeRef.current()}>
      <TransactionForm
        year={focus.year}
        month={focus.month}
        monthLabel={focus.label}
        currency={currency}
        submitting={saving}
        submitError={addError}
        onCancel={onClose}
        onBindClose={(requestClose) => {
          closeRef.current = requestClose
        }}
        onSubmit={submitAdd}
      />
    </Modal>
  )
}
