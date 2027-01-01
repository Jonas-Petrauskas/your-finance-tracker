import { useTranslation } from 'react-i18next'
import { useAddTransaction } from '../../../hooks/useAddTransaction'
import type { MonthListItem } from '../../../lib/types'
import { ConfirmDialog } from '../../ui/ConfirmDialog'
import { SidePanel } from '../../ui/SidePanel'
import { AddTransactionForm } from './AddTransactionForm'

type Props = {
  open: boolean
  /** Month the panel starts on. */
  focus: MonthListItem
  /** Every added month, for picking a date outside it. */
  months: MonthListItem[]
  currency: string
  onClose: () => void
}

/** Smart: adds income or an expense from any signed-in page. */
export function AddTransactionPanel({
  open,
  focus,
  months,
  currency,
  onClose,
}: Props) {
  const { t } = useTranslation()
  const entry = useAddTransaction({ open, focus, months, onClose })

  return (
    <>
      <SidePanel
        open={open}
        label={t('month.transactions.addTitle')}
        onClose={entry.requestClose}
      >
        <AddTransactionForm
          draft={entry.draft}
          amountMissing={entry.amountMissing}
          ready={entry.ready}
          months={months}
          currency={currency}
          labels={entry.labels}
          saving={entry.saving}
          saveError={entry.saveError}
          onChange={entry.change}
          onKind={entry.chooseKind}
          onSave={entry.save}
          onClose={entry.requestClose}
        />
      </SidePanel>
      <ConfirmDialog
        open={entry.askDiscard}
        title={t('common.unsavedTitle')}
        message={t('common.unsavedBody')}
        confirmLabel={t('common.discard')}
        cancelLabel={t('common.stay')}
        onCancel={entry.stay}
        onConfirm={entry.discard}
      />
    </>
  )
}
