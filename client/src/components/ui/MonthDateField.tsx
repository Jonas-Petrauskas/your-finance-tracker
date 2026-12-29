import {
  dayFromMonthDate,
  monthDateBounds,
  monthDateValue,
} from '../../lib/monthDate'

type Props = {
  label: string
  year: number
  month: number
  day: number
  onChange: (day: number | null) => void
  className: string
}

export function MonthDateField({
  label,
  year,
  month,
  day,
  onChange,
  className,
}: Props) {
  const bounds = monthDateBounds(year, month)

  return (
    <label className="flex flex-col gap-[5px]">
      <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
        {label}
      </span>
      <input
        className={className}
        type="date"
        min={bounds.min}
        max={bounds.max}
        value={monthDateValue(year, month, day)}
        onChange={(event) => {
          onChange(dayFromMonthDate(event.target.value, year, month))
        }}
      />
    </label>
  )
}
