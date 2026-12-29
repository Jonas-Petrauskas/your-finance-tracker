import { useEffect, useRef } from 'react'
import { monthRelation } from '../../../lib/homePulse'
import type { MonthListItem } from '../../../lib/types'
import { MonthListRow } from '../shared/MonthListRow'

type Props = {
  months: MonthListItem[]
  currency: string
  highlightedYear?: number | null
  highlightedMonth?: number | null
  onDelete: (month: MonthListItem) => void
}

export function MonthList({
  months,
  currency,
  highlightedYear = null,
  highlightedMonth = null,
  onDelete,
}: Props) {
  const listRef = useRef<HTMLUListElement>(null)

  const hasNewMonth = months.some(
    (month) => month.year === highlightedYear && month.month === highlightedMonth,
  )

  // Scroll snapping holds on to the old first month, so a new one lands off screen.
  useEffect(() => {
    if (hasNewMonth) listRef.current?.scrollTo({ left: 0, top: 0 })
  }, [hasNewMonth, highlightedYear, highlightedMonth])

  return (
    <ul ref={listRef} className="home-months-list">
      {months.map((month) => (
        <MonthListRow
          key={month.id}
          month={month}
          currency={currency}
          relation={monthRelation(month.year, month.month)}
          justAdded={
            highlightedYear === month.year && highlightedMonth === month.month
          }
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
