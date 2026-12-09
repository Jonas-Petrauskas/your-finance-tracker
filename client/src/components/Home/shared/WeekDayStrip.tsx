import type { WeekDayChip } from '../../../lib/homePulse'

type Props = {
  days: WeekDayChip[]
}

export function WeekDayStrip({ days }: Props) {
  return (
    <div className="flex gap-1.5" aria-label="Week days">
      {days.map((day) => (
        <div
          key={`${day.weekday}-${day.date}`}
          className="flex min-w-0 flex-1 flex-col items-center gap-1"
        >
          <span
            className={`text-[9px] font-semibold leading-3 ${
              day.isToday ? 'text-[var(--brand-accent)]' : 'text-[var(--muted)]'
            }`}
          >
            {day.weekday}
          </span>
          <div
            className={`h-3 w-full rounded-full ${
              day.isToday
                ? 'bg-[var(--brand-accent)] shadow-[0_0_12px_var(--brand-accent)]'
                : day.isPast
                  ? 'bg-[var(--ink)]/40'
                  : 'bg-[var(--ink)]/15'
            }`}
            title={`${day.weekday} ${day.date}`}
          />
        </div>
      ))}
    </div>
  )
}
