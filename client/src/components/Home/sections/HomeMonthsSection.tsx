import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { MonthListItem } from '../../../lib/types'
import { MonthList } from './MonthList'

type Props = {
  months: MonthListItem[]
  currency: string
  /** Name of the month the add button creates. */
  addMonthName: string
  /** Left out while the "month has started" banner offers the same button. */
  addButton: ReactNode
  highlightedYear?: number | null
  highlightedMonth?: number | null
  onDelete: (month: MonthListItem) => void
}

export function HomeMonthsSection({
  months,
  currency,
  addMonthName,
  addButton,
  highlightedYear = null,
  highlightedMonth = null,
  onDelete,
}: Props) {
  const { t } = useTranslation()

  return (
    <section className="home-months">
      <h2 className="home-months-heading display">{t('home.monthsHeading')}</h2>
      {addButton ? <div className="home-months-add">{addButton}</div> : null}
      {months.length === 0 ? (
        <p className="home-months-empty">
          {t('home.emptyMonths', { month: addMonthName })}
        </p>
      ) : (
        <MonthList
          months={months}
          currency={currency}
          highlightedYear={highlightedYear}
          highlightedMonth={highlightedMonth}
          onDelete={onDelete}
        />
      )}
    </section>
  )
}
