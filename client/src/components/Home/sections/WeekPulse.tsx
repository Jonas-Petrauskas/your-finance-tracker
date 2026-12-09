import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import {
  weekDayChips,
  weekRangeLabel,
  type HomePulseSnapshot,
} from '../../../lib/homePulse'
import { WeekDayStrip } from '../shared/WeekDayStrip'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
  /** Desktop pulse card omits bills footer (shown in AttentionPanel). */
  showActions?: boolean
  onLogSpend?: () => void
}

export function WeekPulse({
  pulse,
  currency,
  showActions = true,
  onLogSpend,
}: Props) {
  const { t } = useTranslation()
  const days = weekDayChips()
  const range = weekRangeLabel()
  const daysLeftInWeek = days.filter((day) => day.isToday || !day.isPast).length
  const weekLeftCents = pulse.dailyBudgetCents * daysLeftInWeek
  const soonTotal = pulse.unpaidSoon.reduce(
    (sum, item) => sum + item.amountCents,
    0,
  )
  const nextBill = pulse.unpaidSoon[0]

  const actionLabel =
    pulse.action.kind === 'add_bill'
      ? t('home.pulse.actionAddBill')
      : nextBill
        ? t('home.pulse.actionPayDue', {
            name: nextBill.name,
            amount: formatMoney(nextBill.amountCents, currency),
          })
        : t('home.pulse.actionReview')

  return (
    <section
      className={`flex w-full flex-col gap-4 rounded-2xl border-2 border-[var(--brand-accent)] bg-[var(--panel)] text-left text-[var(--ink)] ${
        showActions ? 'p-5' : 'min-h-[297px] p-6'
      }`}
      aria-label={t('home.pulse.badge')}
    >
      <div className="flex flex-col gap-1">
        <p className="text-[12px] font-medium text-[var(--muted)]">{range}</p>
        <p
          className={`score tabular-nums ${
            showActions ? 'text-[52px]' : 'text-[64px]'
          } ${
            pulse.dailyBudgetCents < 0
              ? 'text-[var(--left-neg)]'
              : 'text-[var(--ink)]'
          }`}
        >
          {formatMoney(pulse.dailyBudgetCents, currency)}
        </p>
        <p className="text-[15px] font-semibold leading-[22px] text-[var(--muted)]">
          {t('home.pulse.perDay')}
        </p>
      </div>

      <p className="text-[13px] leading-[18px] text-[var(--muted)]">
        {t('home.pulse.leftLine', {
          amount: formatMoney(weekLeftCents, currency),
          days: daysLeftInWeek,
        })}
      </p>

      <WeekDayStrip days={days} />

      {onLogSpend ? (
        <button
          type="button"
          onClick={onLogSpend}
          className="flex min-h-11 w-full items-center justify-center gap-[7px] rounded-xl border border-[var(--line)] bg-[var(--paper)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--ink)] transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-soft)]"
        >
          <span
            className="flex size-[15px] items-center justify-center text-[18px] font-medium leading-none"
            aria-hidden
          >
            +
          </span>
          {t('home.pulse.actionSpentToday')}
        </button>
      ) : null}

      {showActions ? (
        <>
          <Link
            to={pulse.action.href}
            className={`flex min-h-11 w-full items-center justify-center rounded-xl px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] transition-colors ${
              nextBill
                ? 'bg-[var(--brand-accent)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--panel)]'
                : 'border border-[var(--line)] text-[var(--ink)] hover:border-[var(--brand-accent)]'
            }`}
          >
            {actionLabel}
          </Link>

          <p className="text-[13px] font-medium leading-[18px] text-[var(--muted)]">
            {pulse.unpaidSoonCount === 0
              ? t('home.pulse.billsNone')
              : t('home.pulse.billsSoon', {
                  count: pulse.unpaidSoonCount,
                  amount: formatMoney(soonTotal, currency),
                })}
          </p>

          {pulse.unpaidSoon.slice(0, 3).map((bill) => (
            <div
              key={bill.id}
              className="flex justify-between border-t border-[var(--line)] py-2.5 text-[13px] font-medium"
            >
              <span>{bill.name}</span>
              <span className="tabular-nums text-[var(--muted)]">
                {formatMoney(bill.amountCents, currency)}
              </span>
            </div>
          ))}
        </>
      ) : null}
    </section>
  )
}
