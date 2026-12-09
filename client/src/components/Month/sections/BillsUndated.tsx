import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { RecurringItem } from '../../../lib/types'

type Props = {
  items: RecurringItem[]
  currency: string
  onTogglePaid: (item: RecurringItem) => void
}

export function BillsUndated({ items, currency, onTogglePaid }: Props) {
  const { t } = useTranslation()

  if (items.length === 0) return null

  return (
    <section className="flex w-full flex-col gap-[7px] rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[14px]">
      <h2 className="text-base font-bold leading-[22px] text-[var(--ink)]">
        {t('month.bills.undatedHeading')}
      </h2>

      {items.map((item) => {
        const isIncome = item.direction === 'INCOME'
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onTogglePaid(item)}
            className={`flex w-full items-center gap-2.5 text-left ${
              item.paid ? 'opacity-55' : ''
            }`}
          >
            <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <span
                className={`truncate text-sm font-semibold leading-[19px] text-[var(--ink)] ${
                  item.paid ? 'line-through' : ''
                }`}
              >
                {item.name}
              </span>
              <span className="text-xs leading-[17px] text-[var(--muted)]">
                {item.paid
                  ? t(
                      isIncome
                        ? 'month.bills.markExpected'
                        : 'month.bills.markUnpaid',
                    )
                  : t(
                      isIncome
                        ? 'month.bills.markReceived'
                        : 'month.bills.undatedHint',
                    )}
              </span>
            </span>
            <span className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[var(--ink)]">
              {isIncome ? '+' : ''}
              {formatMoney(item.amountCents, currency)}
            </span>
          </button>
        )
      })}
    </section>
  )
}
