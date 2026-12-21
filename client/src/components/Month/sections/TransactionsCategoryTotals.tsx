import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { categoryLabel } from '../../../lib/types'
import type { CategorySpend } from '../../../lib/transactionsMonth'

type Props = {
  rows: CategorySpend[]
  currency: string
}

export function TransactionsCategoryTotals({ rows, currency }: Props) {
  const { t } = useTranslation()

  return (
    <section className="flex min-w-0 flex-1 flex-col rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-3 lg:p-4">
      <h2 className="display mb-1 text-[18px] font-bold leading-6 text-[var(--ink)]">
        {t('month.transactions.byCategory')}
      </h2>
      {rows.length === 0 ? (
        <p className="py-3 text-[13px] leading-[18px] text-[var(--muted)]">
          {t('month.transactions.categoryEmpty')}
        </p>
      ) : (
        rows.map((row) => (
          <div
            key={row.category}
            className="flex min-h-11 items-center justify-between gap-3 border-t border-[var(--line)]"
          >
            <span className="text-[14px] leading-5 text-[var(--ink)]">
              {categoryLabel(row.category)}
            </span>
            <span className="tabular-nums text-[14px] font-semibold leading-5 text-[var(--expense)]">
              {formatMoney(row.amountCents, currency)}
            </span>
          </div>
        ))
      )}
    </section>
  )
}
