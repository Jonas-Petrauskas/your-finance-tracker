import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { MonthlySummary } from '../../../lib/types'
import { useSpendVsPreviousMonth } from '../../../hooks/useSpendVsPreviousMonth'

type Props = {
  year: number
  month: number
  summary: MonthlySummary
  currency: string
  currentShortLabel: string
}

export function OverviewSpendCompare({
  year,
  month,
  summary,
  currency,
  currentShortLabel,
}: Props) {
  const { t } = useTranslation()
  const compare = useSpendVsPreviousMonth(year, month, summary)

  if (compare.loading) return null

  const title = !compare.hasPrevious
    ? t('month.overview.compare.title')
    : compare.tone === 'less'
      ? t('month.overview.compare.spendingDown')
      : compare.tone === 'more'
        ? t('month.overview.compare.spendingUp')
        : t('month.overview.compare.spendingSame')

  const subtitle = !compare.hasPrevious
    ? t('month.overview.compare.empty')
    : compare.tone === 'less'
      ? t('month.overview.compare.lessPlanned', {
          amount: formatMoney(Math.abs(compare.expenseDeltaCents), currency),
          month: compare.previousShortLabel,
        })
      : compare.tone === 'more'
        ? t('month.overview.compare.morePlanned', {
            amount: formatMoney(Math.abs(compare.expenseDeltaCents), currency),
            month: compare.previousShortLabel,
          })
        : t('month.overview.compare.samePlanned', {
            month: compare.previousShortLabel,
          })

  const maxExpense = Math.max(
    compare.currentExpenseCents,
    compare.previousExpenseCents ?? 0,
    1,
  )
  const currentPct = Math.round((compare.currentExpenseCents / maxExpense) * 100)
  const previousPct = compare.previousExpenseCents
    ? Math.round((compare.previousExpenseCents / maxExpense) * 100)
    : 0

  return (
    <section className="flex w-full flex-col gap-3 rounded-2xl border border-[#dbdfd3] bg-white p-[18px] text-left">
      <div className="flex flex-col gap-[5px]">
        <p className="text-[22px] font-bold leading-[30px] text-[#202a20]">
          {title}
        </p>
        <p className="text-[13px] leading-[18px] text-[#526054]">{subtitle}</p>
      </div>

      {compare.hasPrevious ? (
        <>
          <div className="flex items-center gap-1.5">
            <p className="min-w-0 flex-1 text-[13px] font-semibold leading-[18px] text-[#202a20]">
              {currentShortLabel}
            </p>
            <p className="text-[13px] font-bold leading-[18px] text-[#202a20]">
              {formatMoney(compare.currentExpenseCents, currency)}
            </p>
          </div>
          <div className="h-[7px] w-full overflow-hidden rounded bg-[#f0f2e9]">
            <div
              className="h-full rounded bg-[#233b2b]"
              style={{ width: `${currentPct}%` }}
            />
          </div>

          <div className="flex items-center gap-1.5">
            <p className="min-w-0 flex-1 text-[13px] font-semibold leading-[18px] text-[#202a20]">
              {compare.previousShortLabel}
            </p>
            <p className="text-[13px] font-bold leading-[18px] text-[#202a20]">
              {formatMoney(compare.previousExpenseCents ?? 0, currency)}
            </p>
          </div>
          <div className="h-[7px] w-full overflow-hidden rounded bg-[#f0f2e9]">
            <div
              className="h-full rounded bg-[#91a180]"
              style={{ width: `${previousPct}%` }}
            />
          </div>
        </>
      ) : null}
    </section>
  )
}
