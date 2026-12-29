import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { monthRelation } from '../../../lib/homePulse'
import type { MonthListItem } from '../../../lib/types'
import { MonthListRow } from '../shared/MonthListRow'

const SHORT_LIST = 10

type Props = {
  /** Newest first. */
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
  const { t } = useTranslation()
  const [showAll, setShowAll] = useState(false)
  const shown = showAll ? months : months.slice(0, SHORT_LIST)

  return (
    <>
      <ul className="home-months-list">
        {shown.map((month) => (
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
      {months.length > SHORT_LIST ? (
        <button
          type="button"
          className="home-months-toggle"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll
            ? t('home.monthsShowFewer')
            : t('home.monthsShowAll', { total: months.length })}
        </button>
      ) : null}
    </>
  )
}
