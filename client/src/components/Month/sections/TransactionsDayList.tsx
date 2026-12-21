import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { scheduledDayHeading } from '../../../lib/scheduledWeek'
import { categoryLabel, type Transaction } from '../../../lib/types'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Props = {
  year: number
  month: number
  groups: Array<[number, Transaction[]]>
  currency: string
  empty: string
  onEdit: (transaction: Transaction) => void
  onDelete: (transaction: Transaction) => void
}

export function TransactionsDayList({
  year,
  month,
  groups,
  currency,
  empty,
  onEdit,
  onDelete,
}: Props) {
  const { t, i18n } = useTranslation()

  return (
    <section className="flex flex-col gap-1 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-3 lg:p-4">
      <h2 className="display text-[18px] font-bold leading-6 text-[var(--ink)]">
        {t('month.transactions.listHeading')}
      </h2>
      {groups.length === 0 ? (
        <p className="py-3 text-[13px] leading-[18px] text-[var(--muted)]">
          {empty}
        </p>
      ) : (
        groups.map(([day, items]) => (
          <div key={day} className="flex flex-col">
            <p className="pt-3 text-[13px] leading-[18px] text-[var(--muted)]">
              {scheduledDayHeading(year, month, day, i18n.language)}
            </p>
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
                  className="flex min-h-11 items-center gap-2.5 border-t border-[var(--line)] py-2"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                    <p className="truncate text-sm font-semibold leading-[19px] text-[var(--ink)]">
                      {transaction.name}
                    </p>
                    <p className="text-xs leading-[17px] text-[var(--muted)]">
                      {t(
                        `month.transactions.kind${
                          transaction.kind === 'INCOME'
                            ? 'Income'
                            : transaction.kind === 'EXPENSE'
                              ? 'Expense'
                              : 'Transfer'
                        }`,
                      )}
                      {transaction.kind !== 'TRANSFER'
                        ? ` · ${categoryLabel(transaction.category)}`
                        : ` · ${t('month.transactions.transferListHint')}`}
                      {transaction.label ? ` · ${transaction.label.name}` : ''}
                    </p>
                  </div>
                  <p
                    className={`shrink-0 text-sm font-bold leading-[19px] tabular-nums ${
                      transaction.kind === 'EXPENSE'
                        ? 'text-[var(--expense)]'
                        : 'text-[var(--ink)]'
                    }`}
                  >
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
          </div>
        ))
      )}
    </section>
  )
}
