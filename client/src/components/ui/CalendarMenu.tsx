import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { monthName } from '../../lib/homePulse'
import {
  draftDateLabel,
  monthCells,
  neighborMonth,
  sameDate,
  type DayChoice,
  type DraftDate,
} from '../../lib/transactionDraft'
import { ChevronIcon } from './icons'

const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const

type Props = {
  value: DraftDate
  /** Months that can be picked. The arrows skip any that are missing. */
  months: Array<{ year: number; month: number }>
  /** Shortcuts above the calendar. */
  choices: DayChoice[]
  onChoose: (date: DraftDate) => void
}

/** Month calendar with day shortcuts, for a `PickerRow`. */
export function CalendarMenu({ value, months, choices, onChoose }: Props) {
  const { t, i18n } = useTranslation()
  const [view, setView] = useState({ year: value.year, month: value.month })
  const { leading, days } = monthCells(view)
  const today = choices.find((choice) => choice.key === 'today')?.date
  const previous = neighborMonth(months, view, -1)
  const next = neighborMonth(months, view, 1)

  return (
    <>
      {choices.length > 0 ? (
        <div className="chips">
          {choices.map((choice) => (
            <button
              key={choice.key}
              type="button"
              className="chip"
              aria-pressed={sameDate(choice.date, value)}
              onClick={() => onChoose(choice.date)}
            >
              {t(`month.transactions.${choice.key}`)}
            </button>
          ))}
        </div>
      ) : null}
      <div className="calendar-head">
        <button
          type="button"
          aria-label={t('month.transactions.previousMonth')}
          disabled={!previous}
          onClick={() => previous && setView(previous)}
        >
          <ChevronIcon className="h-5 w-5 rotate-90" />
        </button>
        <span aria-live="polite">
          {monthName(view.year, view.month, i18n.language)} {view.year}
        </span>
        <button
          type="button"
          aria-label={t('month.transactions.nextMonth')}
          disabled={!next}
          onClick={() => next && setView(next)}
        >
          <ChevronIcon className="h-5 w-5 -rotate-90" />
        </button>
      </div>
      <div className="calendar-days">
        {WEEKDAYS.map((day) => (
          <span key={day} className="calendar-weekday">
            {t(`month.bills.weekdays.${day}`)}
          </span>
        ))}
        {days.map((day) => {
          const date = { year: view.year, month: view.month, day }
          return (
            <button
              key={day}
              type="button"
              data-option
              style={day === 1 ? { gridColumnStart: leading + 1 } : undefined}
              aria-label={draftDateLabel(date, i18n.language)}
              aria-pressed={sameDate(date, value)}
              aria-current={today && sameDate(date, today) ? 'date' : undefined}
              onClick={() => onChoose(date)}
            >
              {day}
            </button>
          )
        })}
      </div>
    </>
  )
}
