import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { daysInMonth } from '../../../lib/runway'
import { scheduledWeekdayKey } from '../../../lib/scheduledWeek'

const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6] as const

type Props = {
  year: number
  month: number
  unpaidDays: Set<number>
  paidDays: Set<number>
  todayDay: number | null
  selectedDay: number
  onSelectDay: (day: number) => void
}

function mondayOffsetForMonth(year: number, month: number): number {
  const weekday = new Date(year, month - 1, 1).getDay()
  return weekday === 0 ? 6 : weekday - 1
}

export function BillsMonthCalendar({
  year,
  month,
  unpaidDays,
  paidDays,
  todayDay,
  selectedDay,
  onSelectDay,
}: Props) {
  const { t } = useTranslation()

  const cells = useMemo(() => {
    const totalDays = daysInMonth(year, month)
    const leading = mondayOffsetForMonth(year, month)
    const totalCells = Math.ceil((leading + totalDays) / 7) * 7
    return Array.from({ length: totalCells }, (_, index) => {
      const day = index - leading + 1
      if (day < 1 || day > totalDays) return null
      return day
    })
  }, [year, month])

  const rows = useMemo(() => {
    const chunks: Array<Array<number | null>> = []
    for (let i = 0; i < cells.length; i += 7) {
      chunks.push(cells.slice(i, i + 7))
    }
    return chunks
  }, [cells])

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-3 lg:p-4">
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((index) => (
          <div
            key={scheduledWeekdayKey(index)}
            className="py-2 text-center text-[11px] font-semibold leading-[14px] text-[var(--muted)]"
          >
            {t(`month.bills.weekdays.${scheduledWeekdayKey(index)}`)}
          </div>
        ))}
      </div>

      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="grid grid-cols-7 gap-1">
          {row.map((day, cellIndex) => {
            if (day == null) {
              return (
                <div
                  key={`empty-${rowIndex}-${cellIndex}`}
                  className="min-h-11"
                  aria-hidden
                />
              )
            }

            const isToday = todayDay === day
            const isUnpaid = unpaidDays.has(day)
            const isPaid = paidDays.has(day)
            const isSelected = selectedDay === day

            let cellClass =
              'flex min-h-11 min-w-0 items-center justify-center rounded-[8px] text-[13px] font-medium text-[var(--ink)]'

            if (isUnpaid) {
              cellClass += ' bg-[var(--unpaid-soft)]'
            } else if (isPaid) {
              cellClass += ' bg-[var(--paid-soft)]'
            }

            if (isToday || isSelected) {
              cellClass += ' ring-1 ring-[var(--brand)]'
            }
            if (isSelected && !isUnpaid && !isPaid) {
              cellClass += ' bg-[var(--panel-raised)]'
            }

            return (
              <button
                key={day}
                type="button"
                aria-pressed={isSelected}
                aria-current={isToday ? 'date' : undefined}
                onClick={() => onSelectDay(day)}
                className={cellClass}
              >
                {day}
              </button>
            )
          })}
        </div>
      ))}
    </section>
  )
}
