import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { billDayLabel } from '../../../lib/homePulse'
import { clampBillingDay } from '../../../lib/runway'
import type { RecurringItem } from '../../../lib/types'

type Props = {
  year: number
  month: number
  bills: RecurringItem[]
  currency: string
  onTogglePaid: (item: RecurringItem) => void
}

export function BillsDueSoon({
  year,
  month,
  bills,
  currency,
  onTogglePaid,
}: Props) {
  const { t, i18n } = useTranslation()

  const open = bills.filter((item) => !item.paid)
  const openExpenseTotal = open
    .filter((item) => item.direction === 'EXPENSE')
    .reduce((sum, item) => sum + item.amountCents, 0)

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[15px]">
      <div className="flex flex-col gap-[5px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[var(--ink)]">
          {t('month.bills.dueSoon')}
        </h2>
        <p className="text-[13px] leading-[18px] text-[var(--muted)]">
          {open.length === 0
            ? t('month.bills.dueSoonEmpty')
            : t('month.bills.dueSoonSummary', {
                count: open.length,
                amount: formatMoney(openExpenseTotal, currency),
              })}
        </p>
      </div>

      {bills.map((item) => {
        const day = clampBillingDay(item.billingDay ?? 1, year, month)
        const isIncome = item.direction === 'INCOME'
        return (
          <div key={item.id} className="flex flex-col gap-2.5">
            <div className="h-px w-full bg-[var(--line)]" />
            <div className="flex items-center gap-2.5">
              <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                <p className="truncate text-sm font-semibold leading-[19px] text-[var(--ink)]">
                  {item.name}
                </p>
                <p className="text-xs leading-[17px] text-[var(--muted)]">
                  {billDayLabel(year, month, day, i18n.language)}
                  {isIncome ? ` · ${t('common.direction.income')}` : ''}
                </p>
              </div>
              <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[var(--ink)]">
                {isIncome ? '+' : ''}
                {formatMoney(item.amountCents, currency)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onTogglePaid(item)}
              className={
                item.paid
                  ? 'inline-flex w-fit items-center rounded-[7px] bg-[var(--brand-soft)] px-2 py-1 text-[11px] font-semibold leading-[15px] text-[var(--brand)]'
                  : 'inline-flex w-fit items-center rounded-[7px] bg-[var(--warn-soft)] px-2 py-1 text-[11px] font-semibold leading-[15px] text-[var(--ink)]'
              }
            >
              {item.paid
                ? t(
                    isIncome
                      ? 'month.bills.receivedBadge'
                      : 'month.bills.paidBadge',
                  )
                : t(
                    isIncome
                      ? 'month.bills.expectedBadge'
                      : 'month.bills.unpaidBadge',
                  )}
            </button>
          </div>
        )
      })}
    </section>
  )
}
