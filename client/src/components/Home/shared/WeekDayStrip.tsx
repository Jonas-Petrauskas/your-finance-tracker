import type { WeekDayChip } from '../../../lib/homePulse'

type Props = {
  days: WeekDayChip[]
}

export function WeekDayStrip({ days }: Props) {
  return (
    <div className="flex gap-[5px]">
      {days.map((day) => (
        <div
          key={`${day.weekday}-${day.date}`}
          className={`flex min-w-0 flex-1 flex-col items-center gap-[3px] rounded-[7px] py-1.5 ${
            day.isToday
              ? 'bg-[var(--brand)] text-[var(--brand)]'
              : day.isPast
                ? 'bg-[#31493a] text-white'
                : 'bg-[#3b5542] text-white'
          }`}
        >
          <span
            className={`text-[9px] font-semibold leading-3 ${
              day.isToday ? '' : 'text-[#c9dcbf]'
            }`}
          >
            {day.weekday}
          </span>
          <span className="text-[13px] font-bold leading-[18px]">{day.date}</span>
        </div>
      ))}
    </div>
  )
}
