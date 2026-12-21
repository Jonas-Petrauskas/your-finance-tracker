import { useTranslation } from 'react-i18next'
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

const COLUMN_KEYS = ['month', 'in', 'out', 'left', 'cash'] as const

export function MonthList({
  months,
  currency,
  highlightedYear = null,
  highlightedMonth = null,
  onDelete,
}: Props) {
  const { t } = useTranslation()

  if (months.length === 0) return null

  return (
    <div className="flex flex-col gap-[5px]">
      <div
        className="hidden items-center py-1 lg:flex"
        aria-hidden
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 px-[14px]">
          {COLUMN_KEYS.map((key) => (
            <p
              key={key}
              className="min-w-0 flex-1 text-[10px] font-bold leading-[14px] text-[var(--muted)]"
            >
              {t(`home.monthRow.columns.${key}`)}
            </p>
          ))}
          <div className="h-[14px] w-[70px] shrink-0" />
        </div>
        <div className="h-[14px] w-[90px] shrink-0" />
      </div>

      <ul className="grid gap-[5px]">
        {months.map((month) => (
          <MonthListRow
            key={month.id}
            month={month}
            currency={currency}
            relation={monthRelation(month.year, month.month)}
            justAdded={
              highlightedYear === month.year &&
              highlightedMonth === month.month
            }
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  )
}
