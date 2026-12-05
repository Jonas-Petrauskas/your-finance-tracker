import { useTranslation } from 'react-i18next'
import type { MonthListItem } from '../../../lib/types'
import { MonthList } from './MonthList'

type Props = {
  months: MonthListItem[]
  currency: string
  hasData: boolean
  highlightedYear?: number | null
  highlightedMonth?: number | null
  onDelete: (month: MonthListItem) => void
}

export function HomeMonthsSection({
  months,
  currency,
  hasData,
  highlightedYear = null,
  highlightedMonth = null,
  onDelete,
}: Props) {
  const { t } = useTranslation()

  return (
    <section className="flex flex-col gap-[5px]">
      <h2 className="text-[22px] font-bold leading-[30px] text-[#202a20]">
        {t('home.monthsHeading')}
      </h2>
      <p className="text-[13px] leading-[18px] text-[#526054]">
        {t('home.monthsSubtitle')}
      </p>

      {hasData && months.length === 0 ? (
        <div className="mt-2 rounded-2xl border border-dashed border-[#dbdfd3] bg-white px-4 py-8 text-center text-[13px] text-[#526054]">
          {t('home.emptyMonths')}
        </div>
      ) : null}

      {months.length > 0 ? (
        <div className="mt-2">
          <MonthList
            months={months}
            currency={currency}
            highlightedYear={highlightedYear}
            highlightedMonth={highlightedMonth}
            onDelete={onDelete}
          />
        </div>
      ) : null}
    </section>
  )
}