import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { billDayLabel } from '../../../lib/homePulse'
import { categoryLabel, type Transaction } from '../../../lib/types'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Props = {
  year: number
  month: number
  transactions: Transaction[]
  currency: string
  onOpenAdd: () => void
  onEdit: (transaction: Transaction) => void
  onDelete: (transaction: Transaction) => void
}

export function TransactionsTab({
  year,
  month,
  transactions,
  currency,
  onOpenAdd,
  onEdit,
  onDelete,
}: Props) {
  const { t, i18n } = useTranslation()

  const groups = useMemo(() => {
    const byDay = new Map<number, Transaction[]>()
    const ordered = [...transactions].sort((a, b) => {
      if (a.occurredOn !== b.occurredOn) return b.occurredOn - a.occurredOn
      return a.name.localeCompare(b.name)
    })
    for (const transaction of ordered) {
      const list = byDay.get(transaction.occurredOn) ?? []
      list.push(transaction)
      byDay.set(transaction.occurredOn, list)
    }
    return [...byDay.entries()]
  }, [transactions])

  if (transactions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#dbdfd3] bg-white px-4 py-8 text-center text-[#526054]">
        {t('month.transactions.empty')}{' '}
        <button
          type="button"
          onClick={onOpenAdd}
          className="font-semibold text-[#233b2b] underline-offset-2 hover:underline"
        >
          {t('month.transactions.emptyCta')}
        </button>
        .
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-[14px]">
      {groups.map(([day, items]) => (
        <section
          key={day}
          className="flex flex-col gap-2.5 rounded-2xl border border-[#dbdfd3] bg-white p-[15px]"
        >
          <h2 className="text-base font-bold leading-[22px] text-[#202a20]">
            {billDayLabel(year, month, day, i18n.language)}
          </h2>
          {items.map((transaction) => {
            const signed =
              transaction.kind === 'INCOME'
                ? '+'
                : transaction.kind === 'EXPENSE'
                  ? '−'
                  : ''
            return (
              <div
                key={transaction.id}
                className="flex items-center gap-2.5 border-t border-[#dbdfd3] pt-2.5"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                  <p className="truncate text-sm font-semibold leading-[19px] text-[#202a20]">
                    {transaction.name}
                  </p>
                  <p className="truncate text-xs leading-[17px] text-[#526054]">
                    {t(`month.transactions.kind${transaction.kind === 'INCOME' ? 'Income' : transaction.kind === 'EXPENSE' ? 'Expense' : 'Transfer'}`)}
                    {transaction.kind !== 'TRANSFER'
                      ? ` · ${categoryLabel(transaction.category)}`
                      : ''}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[#202a20]">
                  {signed}
                  {formatMoney(transaction.amountCents, currency)}
                </p>
                <ActionsMenu
                  label={t('month.transactions.itemActions')}
                  items={[
                    {
                      id: 'edit',
                      label: t('common.edit'),
                      onSelect: () => onEdit(transaction),
                    },
                    {
                      id: 'delete',
                      label: t('common.delete'),
                      onSelect: () => onDelete(transaction),
                      tone: 'danger',
                    },
                  ]}
                />
              </div>
            )
          })}
        </section>
      ))}
    </div>
  )
}
