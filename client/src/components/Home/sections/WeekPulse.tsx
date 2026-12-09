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
      className={`flex w-full flex-col gap-3 rounded-[18px] border-[3px] border-[var(--rim)] bg-[linear-gradient(160deg,var(--glass-hi)_0%,var(--glass)_45%,#e8c9a0_100%)] text-left text-[var(--ink)] ${
        showActions ? 'p-4' : 'min-h-[297px] p-6'
      }`}
    >
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 text-[10px] font-bold tracking-[0.14em] text-[var(--muted)]">
          {t('home.pulse.badge')}
        </p>
        <p className="shrink-0 text-[11px] font-semibold leading-[15px] text-[var(--muted)]">
          {range}
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <p
          className={`score font-normal ${
            showActions ? 'text-[52px]' : 'text-[64px]'
          } ${
            pulse.dailyBudgetCents < 0
              ? 'text-[var(--left-neg)]'
              : 'text-[var(--ink)]'
          }`}
        >
          {formatMoney(pulse.dailyBudgetCents, currency)}
        </p>
        <p className="text-base font-semibold leading-[22px] text-[var(--ink)]/75">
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
          className="flex w-full items-center justify-center gap-[7px] rounded-[12px] border-2 border-[var(--ink)] bg-[var(--panel)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--ink)]"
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
          {nextBill ? (
            <Link
              to={pulse.action.href}
              className="flex w-full flex-col gap-1 rounded-[12px] bg-[var(--brand)] px-4 py-3 text-left"
            >
              <span className="text-[10px] font-bold tracking-[0.12em] text-[var(--brand-accent)]">
                {t('home.pulse.dueBadge')}
              </span>
              <span className="text-[14px] font-bold leading-[19px] text-[var(--glass-hi)]">
                {actionLabel}
              </span>
            </Link>
          ) : (
            <Link
              to={pulse.action.href}
              className="flex w-full items-center justify-center rounded-[12px] bg-[var(--brand)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--glass-hi)]"
            >
              {actionLabel}
            </Link>
          )}

          <p className="text-[13px] font-semibold leading-[18px] text-[var(--ink)]">
            {pulse.unpaidSoonCount === 0
              ? t('home.pulse.billsNone')
              : t('home.pulse.billsSoon', {
                  count: pulse.unpaidSoonCount,
                  amount: formatMoney(soonTotal, currency),
                })}
          </p>

          {pulse.unpaidSoon.slice(nextBill ? 1 : 0, 3).map((bill) => (
            <div
              key={bill.id}
              className="flex justify-between border-t border-[var(--ink)]/10 py-2.5 text-[13px] font-semibold"
            >
              <span>{bill.name}</span>
              <span>{formatMoney(bill.amountCents, currency)}</span>
            </div>
          ))}
        </>
      ) : null}
    </section>
  )
}
