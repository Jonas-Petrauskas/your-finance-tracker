import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { HomePulseSnapshot } from '../../../lib/homePulse'
import { HomeWeekOrbit } from './HomeWeekOrbit'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
}

export function HomeWeekCheck({ pulse, currency }: Props) {
  const { t } = useTranslation()
  const monthName = pulse.label.split(' ')[0] ?? pulse.label
  const honest = t('home.pulse.honestLine', {
    leftover: formatMoney(pulse.leftCents, currency),
    count: pulse.daysRemaining,
    month: monthName,
    cash: formatMoney(pulse.cashCents, currency),
  })

  if (pulse.incomplete) {
    return (
      <section className="week-check flex flex-col gap-4 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5 lg:p-6">
        <h1 className="display text-[28px] font-bold leading-8 text-[var(--ink)] lg:text-[36px] lg:leading-10">
          {t('home.pulse.incompleteTitle')}
        </h1>
        <Link
          to={pulse.action.href}
          className="inline-flex min-h-[44px] w-fit items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 py-[11px] text-[13px] font-bold text-[var(--on-accent)]"
        >
          {t('home.pulse.actionFirstBill')}
        </Link>
        <p className="max-w-[42rem] text-[15px] leading-6 text-[var(--muted)]">
          {t('home.pulse.incompleteBody', {
            count: pulse.daysRemaining,
            month: monthName,
          })}
        </p>
        <HomeWeekOrbit
          year={pulse.year}
          month={pulse.month}
          monthName={monthName}
          daysRemaining={pulse.daysRemaining}
          leftCents={pulse.leftCents}
          cashCents={pulse.cashCents}
          currency={currency}
          incomplete
          negative={false}
          amountLabel=""
          perDayLabel={t('home.pulse.factDays', {
            count: pulse.daysRemaining,
            month: monthName,
          })}
        />
      </section>
    )
  }

  return (
    <section className="week-check flex flex-col gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5 lg:p-6">
      <h1 className="sr-only">
        {formatMoney(pulse.dailyBudgetCents, currency)} {t('home.pulse.perDay')}
      </h1>
      <HomeWeekOrbit
        year={pulse.year}
        month={pulse.month}
        monthName={monthName}
        daysRemaining={pulse.daysRemaining}
        leftCents={pulse.leftCents}
        cashCents={pulse.cashCents}
        currency={currency}
        incomplete={false}
        negative={pulse.dailyBudgetCents < 0 || pulse.leftCents < 0}
        amountLabel={formatMoney(pulse.dailyBudgetCents, currency)}
        perDayLabel={t('home.pulse.perDay')}
      />
      <p className="sr-only">{honest}</p>
    </section>
  )
}
