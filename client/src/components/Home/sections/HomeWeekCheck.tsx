import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { monthTabPath, type HomePulseSnapshot } from '../../../lib/homePulse'
import { HomeWeekStream } from './HomeWeekStream'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
}

const STATUS_KEYS = {
  zero: 'home.pulse.statusZero',
  over: 'home.pulse.statusOver',
  empty: 'home.pulse.statusEmpty',
  incomplete: 'home.pulse.incompleteTitle',
} as const

export function HomeWeekCheck({ pulse, currency }: Props) {
  const { t } = useTranslation()
  const monthName = pulse.label.split(' ')[0] ?? pulse.label
  const { status } = pulse

  // A fine month needs no headline, but the section still needs a heading.
  const intro = status === 'fine' ? (
    <h2 className="sr-only">{pulse.label}</h2>
  ) : (
    <div className="week-stream-intro">
      <h2 className="week-stream-status display">
        {status === 'other-month' ? pulse.label : t(STATUS_KEYS[status])}
      </h2>
      {status === 'incomplete' ? (
        <>
          <Link
            to={monthTabPath(pulse.year, pulse.month, 'scheduled')}
            className="mt-3 inline-flex min-h-[44px] w-fit items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 py-[11px] text-[13px] font-bold text-[var(--on-accent)]"
          >
            {t('home.pulse.actionFirstBill')}
          </Link>
          <p className="mt-3 max-w-[42rem] text-[15px] leading-6 text-[var(--muted)]">
            {t('home.pulse.incompleteBody', {
              count: pulse.daysRemaining,
              month: monthName,
            })}
          </p>
        </>
      ) : null}
    </div>
  )

  return (
    <section className="week-check">
      <HomeWeekStream
        pulse={pulse}
        monthName={monthName}
        currency={currency}
        intro={intro}
      />
      {status === 'fine' ? (
        <p className="sr-only">
          {t('home.pulse.honestLine', {
            leftover: formatMoney(pulse.leftCents, currency),
            count: pulse.daysRemaining,
            month: monthName,
            cash: formatMoney(pulse.cashCents, currency),
            moneyIn: formatMoney(pulse.incomeCents, currency),
            moneyOut: formatMoney(pulse.expenseCents, currency),
            daily: formatMoney(pulse.dailyBudgetCents, currency),
          })}
        </p>
      ) : null}
    </section>
  )
}
