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

  const actionLabel =
    pulse.action.kind === 'add_bill'
      ? t('home.pulse.actionAddBill')
      : t('home.pulse.actionReview')

  return (
    <section
      className={`flex w-full flex-col gap-[13px] rounded-[18px] bg-[var(--brand)] text-left ${
        showActions ? 'p-4' : 'min-h-[297px] p-6'
      }`}
    >
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 text-[10px] font-bold tracking-[1.2px] text-[var(--brand)]">
          {t('home.pulse.badge')}
        </p>
        <p className="shrink-0 text-[11px] font-semibold leading-[15px] text-[#c9dcbf]">
          {range}
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <p
          className={`font-bold ${
            showActions
              ? 'text-[51px] leading-[57px] tracking-[-1.9px]'
              : 'text-[62px] leading-[69px] tracking-[-2.3px]'
          } ${
            pulse.dailyBudgetCents < 0 ? 'text-[#ffb4a8]' : 'text-[var(--brand)]'
          }`}
        >
          {formatMoney(pulse.dailyBudgetCents, currency)}
        </p>
        <p className="text-base font-semibold leading-[22px] text-white">
          {t('home.pulse.perDay')}
        </p>
      </div>

      <p className="text-[13px] leading-[18px] text-[#c9dcbf]">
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
          className="flex w-full items-center justify-center gap-[7px] rounded-[10px] bg-[var(--brand)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--ink)]"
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
          <div className="h-px w-full bg-[#526853]" />

          <p className="text-[13px] font-semibold leading-[18px] text-white">
            {pulse.unpaidSoonCount === 0
              ? t('home.pulse.billsNone')
              : t('home.pulse.billsSoon', {
                  count: pulse.unpaidSoonCount,
                  amount: formatMoney(soonTotal, currency),
                })}
          </p>

          <Link
            to={pulse.action.href}
            className="flex w-full items-center justify-center rounded-[10px] border border-[#526853] bg-transparent px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--brand)]"
          >
            {actionLabel}
          </Link>
        </>
      ) : null}
    </section>
  )
}
