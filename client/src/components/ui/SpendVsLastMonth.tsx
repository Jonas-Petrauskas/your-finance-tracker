import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../lib/format'
import type { MonthlySummary } from '../../lib/types'
import { useSpendVsPreviousMonth } from '../../hooks/useSpendVsPreviousMonth'

type Props = {
  year: number
  month: number
  summary: MonthlySummary
  currency: string
}

export function SpendVsLastMonth({ year, month, summary, currency }: Props) {
  const { t } = useTranslation()
  const compare = useSpendVsPreviousMonth(year, month, summary)

  if (compare.loading) return null

  const barPct =
    summary.incomeCents > 0
      ? Math.min(100, Math.round((summary.expenseCents / summary.incomeCents) * 100))
      : 0

  const message = !compare.hasPrevious
    ? null
    : compare.tone === 'more'
      ? t('month.overview.compare.spentMore', {
          amount: formatMoney(Math.abs(compare.expenseDeltaCents), currency),
        })
      : compare.tone === 'less'
        ? t('month.overview.compare.spentLess', {
            amount: formatMoney(Math.abs(compare.expenseDeltaCents), currency),
          })
        : t('month.overview.compare.spentSame')

  return (
    <section className="surface-card px-4 py-4 text-left">
      <h2 className="display text-lg font-semibold tracking-tight text-(--ink)">
        {t('month.overview.compare.title')}
      </h2>
      <p className="mt-1 text-sm text-(--muted)">
        {t('month.overview.compare.hint')}
      </p>

      {!compare.hasPrevious ? (
        <p className="mt-3 text-sm text-(--muted)">
          {t('month.overview.compare.empty')}
        </p>
      ) : (
        <p
          className={`mt-3 text-base font-medium ${
            compare.tone === 'more'
              ? 'text-(--expense)'
              : compare.tone === 'less'
                ? 'text-(--income)'
                : 'text-(--ink)'
          }`}
        >
          {message}
        </p>
      )}

      {summary.incomeCents > 0 ? (
        <div className="mt-4">
          <div className="h-2 overflow-hidden rounded-full bg-(--expense-soft)">
            <div
              className="bar-expense h-full rounded-full"
              style={{ width: `${barPct}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-(--muted)">
            {t('month.overview.compare.ofIncome', {
              pct: compare.ofIncomePct ?? 0,
            })}
          </p>
        </div>
      ) : null}
    </section>
  )
}
