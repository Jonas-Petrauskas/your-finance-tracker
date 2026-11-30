import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { HomePulseSnapshot } from '../../../lib/homePulse'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
}

export function WeekPulse({ pulse, currency }: Props) {
  const { t } = useTranslation()
  const leftNegative = pulse.leftCents < 0
  const dailyNegative = pulse.dailyBudgetCents < 0

  const actionLabel =
    pulse.action.kind === 'open_bills'
      ? t('home.pulse.actionClear', { name: pulse.action.nextName })
      : pulse.action.kind === 'add_bill'
        ? t('home.pulse.actionAddBill')
        : t('home.pulse.actionReview')

  return (
    <section className="tile tile-left text-left">
      <p className="text-xs font-semibold uppercase tracking-wide text-(--left)">
        {t('home.pulse.eyebrow', { label: pulse.label })}
      </p>
      <h2 className="display mt-2 text-2xl font-semibold tracking-tight text-(--ink) sm:text-3xl">
        {dailyNegative
          ? t('home.pulse.headlineTight')
          : t('home.pulse.headlineOk')}
      </h2>
      <p
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${
          dailyNegative ? 'text-(--left-neg)' : 'text-(--left)'
        }`}
      >
        {formatMoney(pulse.dailyBudgetCents, currency)}
        <span className="ml-2 text-base font-semibold text-(--muted)">
          {t('home.pulse.perDay')}
        </span>
      </p>
      <p className="mt-2 text-sm text-(--muted)">
        {t('home.pulse.leftLine', {
          amount: formatMoney(pulse.leftCents, currency),
          days: pulse.daysRemaining,
        })}
        {leftNegative ? ` ${t('home.pulse.overPlan')}` : ''}
      </p>
      <p className="mt-1 text-sm text-(--muted)">
        {pulse.unpaidSoonCount === 0
          ? t('home.pulse.unpaidNone')
          : t('home.pulse.unpaidSoon', { count: pulse.unpaidSoonCount })}
      </p>
      <Link
        to={pulse.action.href}
        className="btn-primary mt-5 inline-flex px-4 py-2 text-sm"
      >
        {actionLabel}
      </Link>
    </section>
  )
}
