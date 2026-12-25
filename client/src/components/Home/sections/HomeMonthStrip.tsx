import { useTranslation } from 'react-i18next'
import { billDayLabel } from '../../../lib/homePulse'
import { daysInMonth } from '../../../lib/runway'

type Props = {
  year: number
  month: number
  /** Days left in the month, counting today. */
  daysRemaining: number
  over: boolean
}

/** One bar per day: past days, today, then the days still to come. */
export function HomeMonthStrip({ year, month, daysRemaining, over }: Props) {
  const { t, i18n } = useTranslation()
  const total = daysInMonth(year, month)
  const today = total - daysRemaining + 1

  return (
    <div className={`month-strip${over ? ' is-over' : ''}`}>
      <div
        className="month-strip-days"
        role="img"
        aria-label={t('home.pulse.stripAria', { day: today, total })}
      >
        {Array.from({ length: total }, (_, index) => {
          const day = index + 1
          const state = day === today ? 'is-today' : day > today ? 'is-ahead' : ''
          return <span key={day} className={state} />
        })}
      </div>
      <div className="month-strip-ends">
        <span>{billDayLabel(year, month, 1, i18n.language)}</span>
        <span>{billDayLabel(year, month, total, i18n.language)}</span>
      </div>
    </div>
  )
}
