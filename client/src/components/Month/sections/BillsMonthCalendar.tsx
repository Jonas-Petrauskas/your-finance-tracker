import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { daysInMonth } from '../../../lib/runway'

const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const

type Props = {
  year: number
  month: number
  label: string
  unpaidDays: Set<number>
  paidDays: Set<number>
  todayDay: number | null
}

function mondayOffsetForMonth(year: number, month: number): number {
  const weekday = new Date(year, month - 1, 1).getDay()
  return weekday === 0 ? 6 : weekday - 1
}

export function BillsMonthCalendar({
  year,
  month,
  label,
  unpaidDays,
  paidDays,
  todayDay,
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
    <section className="flex min-w-0 flex-1 flex-col gap-2 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[15px]">
      <div className="flex flex-col gap-[5px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[var(--ink)]">
          {label}
        </h2>
        <p className="text-[13px] leading-[18px] text-[var(--muted)]">
          {t('month.bills.calendarHint')}
        </p>
      </div>

      <div className="flex gap-1">
        {WEEKDAYS.map((weekday, index) => (
          <div
            key={`${weekday}-${index}`}
            className="flex min-w-0 flex-1 flex-col items-center py-[5px]"
          >
            <span className="text-[11px] font-semibold leading-[14px] text-[var(--ink)]">
              {t(`month.bills.weekdays.${weekday}`)}
            </span>
          </div>
        ))}
      </div>

      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1">
          {row.map((day, cellIndex) => {
            if (day == null) {
              return (
                <div
                  key={`empty-${rowIndex}-${cellIndex}`}
                  className="min-w-0 flex-1 py-[5px]"
                  aria-hidden
                />
              )
            }

            const isToday = todayDay === day
            const isUnpaid = unpaidDays.has(day)
            const isPaid = paidDays.has(day)

            let cellClass =
              'flex min-w-0 flex-1 flex-col items-center rounded-[6px] py-[5px]'
            let textClass =
              'text-xs font-medium leading-[17px] text-[var(--ink)]'

            if (isUnpaid) {
              cellClass += ' bg-[#3a3428]'
              if (isToday) {
                cellClass += ' ring-1 ring-[var(--brand)]'
              }
            } else if (isPaid) {
              cellClass += ' bg-[#243028]'
              if (isToday) {
                cellClass += ' ring-1 ring-[var(--brand)]'
              }
            } else if (isToday) {
              cellClass += ' bg-[var(--panel-raised)] ring-1 ring-[var(--brand)]'
            }

            return (
              <div key={day} className={cellClass}>
                <span className={textClass}>{day}</span>
              </div>
            )
          })}
        </div>
      ))}
    </section>
  )
}
