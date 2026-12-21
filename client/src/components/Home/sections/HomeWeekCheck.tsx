import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { HomePulseSnapshot } from '../../../lib/homePulse'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
}

export function HomeWeekCheck({ pulse, currency }: Props) {
  const { t } = useTranslation()
  const monthName = pulse.label.split(' ')[0] ?? pulse.label

  if (pulse.incomplete) {
    return (
      <section className="flex flex-col gap-4 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5 lg:p-6">
        <h1 className="display text-[28px] font-bold leading-8 text-[var(--ink)] lg:text-[36px] lg:leading-10">
          {t('home.pulse.incompleteTitle')}
        </h1>
        <p className="max-w-[42rem] text-[15px] leading-6 text-[var(--muted)]">
          {t('home.pulse.incompleteBody', {
            days: pulse.daysRemaining,
            month: monthName,
          })}
        </p>
        <p className="text-[15px] leading-6 text-[var(--muted)]">
          {t('home.pulse.cashUnused', {
            cash: formatMoney(pulse.cashCents, currency),
          })}
        </p>
        <Link
          to={pulse.action.href}
          className="inline-flex w-fit items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 py-[11px] text-[13px] font-bold text-[var(--on-accent)]"
        >
          {t('home.pulse.actionFirstBill')}
        </Link>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5 lg:p-6">
      <h1
        className={`display text-[42px] font-bold leading-none tracking-[-0.03em] lg:text-[56px] ${
          pulse.dailyBudgetCents < 0
            ? 'text-[var(--expense)]'
            : 'text-[var(--ink)]'
        }`}
      >
        {formatMoney(pulse.dailyBudgetCents, currency)}
      </h1>
      <p className="text-[15px] font-medium text-[var(--ink)]">
        {t('home.pulse.perDay')}
      </p>
      <p className="max-w-[40rem] text-[15px] leading-6 text-[var(--muted)]">
        {t('home.pulse.honestLine', {
          leftover: formatMoney(pulse.leftCents, currency),
          days: pulse.daysRemaining,
          month: monthName,
          cash: formatMoney(pulse.cashCents, currency),
        })}
      </p>
    </section>
  )
}
