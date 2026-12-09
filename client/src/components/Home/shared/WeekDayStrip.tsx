import type { WeekDayChip } from '../../../lib/homePulse'

type Props = {
  days: WeekDayChip[]
}

export function WeekDayStrip({ days }: Props) {
  return (
    <div className="flex gap-1" aria-label="Week days">
      {days.map((day) => (
        <div
          key={`${day.weekday}-${day.date}`}
          className={`flex min-h-10 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 ${
            day.isToday
              ? 'bg-[var(--brand-accent)] text-[var(--ink)]'
              : day.isPast
                ? 'text-[var(--ink)]/45'
                : 'text-[var(--muted)]'
          }`}
        >
          <span className="text-[9px] font-semibold leading-3">{day.weekday}</span>
          <span
            className={`text-[12px] leading-4 tabular-nums ${
              day.isToday ? 'font-bold' : 'font-medium'
            }`}
          >
            {day.date}
          </span>
        </div>
      ))}
    </div>
  )
}
