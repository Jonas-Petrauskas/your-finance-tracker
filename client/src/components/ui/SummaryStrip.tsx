import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../lib/format'
import type { MonthlySummary } from '../../lib/types'
import { computeNetWorthCents, computeProjectedCents } from '../../lib/wealth'

export type SummaryVariant = 'cashflow' | 'wealth'

type Props = {
  summary: MonthlySummary
  currency: string
  bankBalanceCents: number
  savingsCents?: number
  variant?: SummaryVariant
}

export function SummaryStrip({
  summary,
  currency,
  bankBalanceCents,
  savingsCents = 0,
  variant = 'cashflow',
}: Props) {
  const { t } = useTranslation()
  const leftNegative = summary.leftCents < 0
  const netWorthCents = computeNetWorthCents(bankBalanceCents, savingsCents)
  const projectedCents = computeProjectedCents({
    bankBalanceCents,
    savingsCents,
    leftCents: summary.leftCents,
  })

  if (variant === 'cashflow') {
    return (
      <section className="grid gap-3 sm:grid-cols-3">
        <div className="tile tile-income">
          <p className="text-xs font-semibold uppercase tracking-wide text-(--income)">
            {t('common.income')}
          </p>
          <p className="mt-1 text-2xl font-bold text-(--income)">
            {formatMoney(summary.incomeCents, currency)}
          </p>
        </div>
        <div className="tile tile-expense">
          <p className="text-xs font-semibold uppercase tracking-wide text-(--expense)">
            {t('common.expenses')}
          </p>
          <p className="mt-1 text-2xl font-bold text-(--expense)">
            {formatMoney(summary.expenseCents, currency)}
          </p>
        </div>
        <div
          className={`tile ${leftNegative ? 'tile-left-neg' : 'tile-left'}`}
        >
          <p
            className="text-xs font-semibold uppercase tracking-wide"
            style={{
              color: leftNegative ? 'var(--left-neg)' : 'var(--left)',
            }}
          >
            {t('month.summary.leftThisMonth')}
          </p>
          <p
            className="mt-1 text-2xl font-bold"
            style={{
              color: leftNegative ? 'var(--left-neg)' : 'var(--left)',
            }}
          >
            {formatMoney(summary.leftCents, currency)}
          </p>
          <p className="mt-1 text-xs text-(--muted)">
            {t('month.summary.cashflowPlan')}
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="grid gap-3 sm:grid-cols-2">
      <div className="tile tile-bank">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
          {t('common.cashSavings')}
        </p>
        <p className="mt-1 text-2xl font-bold text-(--ink)">
          {formatMoney(bankBalanceCents, currency)}
        </p>
      </div>
      <div className="tile tile-wealth">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
          {t('month.wealth.netWorthNow')}
        </p>
        <p className="mt-1 text-2xl font-bold text-(--ink)">
          {formatMoney(netWorthCents, currency)}
        </p>
        <p className="mt-1 text-xs text-(--muted)">
          {t('month.wealth.cashPlusSavings')}
        </p>
      </div>
      <div className="tile tile-left sm:col-span-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-(--left)">
          {t('month.wealth.projectedAfterMonth')}
        </p>
        <p className="mt-1 text-2xl font-bold text-(--left)">
          {formatMoney(projectedCents, currency)}
        </p>
        <p className="mt-1 text-xs text-(--muted)">
          {t('month.wealth.projectedBankOnly')}
        </p>
      </div>
    </section>
  )
}
