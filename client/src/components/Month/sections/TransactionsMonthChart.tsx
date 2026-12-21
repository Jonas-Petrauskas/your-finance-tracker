import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import {
  bucketLabel,
  type MonthChartBucket,
} from '../../../lib/transactionsMonth'

type Props = {
  buckets: MonthChartBucket[]
  currency: string
  compact?: boolean
}

export function TransactionsMonthChart({
  buckets,
  currency,
  compact = false,
}: Props) {
  const { t } = useTranslation()
  const maxCents = Math.max(
    1,
    ...buckets.map((bucket) => bucket.incomeCents + bucket.expenseCents),
  )

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-3 lg:p-4">
      <h2 className="display text-[18px] font-bold leading-6 text-[var(--ink)]">
        {t('month.transactions.chartTitle')}
      </h2>
      <div
        className={`flex items-end gap-1.5 lg:gap-2.5 ${
          compact ? 'h-[72px]' : 'h-[120px] lg:h-[160px]'
        }`}
      >
        {buckets.map((bucket) => {
          const total = bucket.incomeCents + bucket.expenseCents
          const height = bucket.later
            ? 4
            : total === 0
              ? 4
              : Math.max(12, Math.round((total / maxCents) * 100))
          return (
            <div
              key={`${bucket.startDay}-${bucket.endDay}`}
              className="flex h-full min-w-0 flex-1 items-end"
            >
              <div
                className={`w-full rounded-t-[8px] ${
                  bucket.later || total === 0
                    ? 'bg-[var(--line)]'
                    : 'bg-[var(--unpaid-soft)]'
                }`}
                style={{ height: bucket.later || total === 0 ? 4 : `${height}%` }}
                title={t('month.transactions.bucketAria', {
                  range: bucketLabel(bucket.startDay, bucket.endDay),
                  income: formatMoney(bucket.incomeCents, currency),
                  spend: formatMoney(bucket.expenseCents, currency),
                })}
              />
            </div>
          )
        })}
      </div>
      <div className="flex gap-1.5 lg:gap-2.5">
        {buckets.map((bucket) => (
          <span
            key={`${bucket.startDay}-${bucket.endDay}-label`}
            className="min-w-0 flex-1 text-center text-[11px] leading-[14px] text-[var(--muted)]"
          >
            {bucketLabel(bucket.startDay, bucket.endDay)}
          </span>
        ))}
      </div>
    </section>
  )
}
