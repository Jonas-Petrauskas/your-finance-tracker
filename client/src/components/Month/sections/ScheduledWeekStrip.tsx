import { useTranslation } from 'react-i18next'
import {
  scheduledWeekdayKey,
  type ScheduledWeekDay,
} from '../../../lib/scheduledWeek'

type Props = {
  days: ScheduledWeekDay[]
  selectedDay: number
  todayNote: string | null
  onSelectDay: (day: number) => void
}

export function ScheduledWeekStrip({
  days,
  selectedDay,
  todayNote,
  onSelectDay,
}: Props) {
  const { t } = useTranslation()

  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1 [touch-action:pan-x] lg:grid lg:grid-cols-7 lg:overflow-visible"
      role="list"
    >
      {days.map((day) => {
        const selected = day.inMonth && day.date === selectedDay
        const weekday = t(
          `month.bills.weekdays.${scheduledWeekdayKey(day.weekdayIndex)}`,
        )
        const className = `flex min-h-[72px] w-full min-w-[72px] flex-col rounded-[12px] border px-3 py-2.5 text-left lg:min-w-0 ${
          selected
            ? 'border-[var(--brand)] bg-[var(--panel-raised)]'
            : 'border-[var(--line)] bg-[var(--panel)]'
        } ${day.inMonth ? '' : 'opacity-40'}`

        const body = (
          <>
            <span className="display text-[18px] font-bold leading-6 text-[var(--ink)]">
              {day.date}
            </span>
            <span className="text-[12px] leading-4 text-[var(--muted)]">
              {weekday}
            </span>
            {day.isToday && todayNote ? (
              <span className="mt-1.5 text-[11px] leading-[14px] text-[var(--unpaid)]">
                {todayNote}
              </span>
            ) : null}
          </>
        )

        if (!day.inMonth) {
          return (
            <div
              key={`${day.year}-${day.month}-${day.date}`}
              className={className}
              role="listitem"
              aria-hidden
            >
              {body}
            </div>
          )
        }

        return (
          <div
            key={`${day.year}-${day.month}-${day.date}`}
            role="listitem"
            className="min-w-[72px] lg:min-w-0"
          >
            <button
              type="button"
              aria-pressed={selected}
              aria-current={day.isToday ? 'date' : undefined}
              onClick={() => onSelectDay(day.date)}
              className={`${className} w-full`}
            >
              {body}
            </button>
          </div>
        )
      })}
    </div>
  )
}
