import { useState, type FocusEvent, type PointerEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { HomePulseSnapshot } from '../../../lib/homePulse'
import type { StreamFact } from '../../../lib/moneyStream'
import { MoneyStream } from '../../ui/MoneyStream'
import { HomeMonthStrip } from './HomeMonthStrip'

type Props = {
  pulse: HomePulseSnapshot
  monthName: string
  currency: string
  /** Page heading, and the first action when the month is incomplete. */
  intro: ReactNode
}

export function HomeWeekStream({
  pulse,
  monthName,
  currency,
  intro,
}: Props) {
  const { t } = useTranslation()
  const [hovered, setHovered] = useState<StreamFact | null>(null)
  const [focused, setFocused] = useState<StreamFact | null>(null)
  const [selected, setSelected] = useState<StreamFact | null>(null)
  const active = hovered ?? focused ?? selected

  const { status, incomeCents, expenseCents, leftCents } = pulse
  const leftover = formatMoney(leftCents, currency)
  const moneyIn = formatMoney(incomeCents, currency)
  const moneyOut = formatMoney(expenseCents, currency)
  // Long amounts step down on phone so they stay on one line.
  const amountClass = `week-check-amount display${
    leftCents < 0 ? ' is-negative' : ''
  }${leftover.length > 11 ? ' is-long' : ''}`

  // Day counts only mean something while the month is running and complete.
  const showDays = status !== 'other-month' && status !== 'incomplete'

  // Touch and mouse clicks keep a choice through `selected`. Only a real mouse
  // hover or keyboard focus previews, so pressing again can clear it.
  function handlers(fact: StreamFact) {
    return {
      onPointerEnter: (event: PointerEvent) => {
        if (event.pointerType === 'mouse') setHovered(fact)
      },
      onPointerLeave: () => setHovered(null),
      onFocus: (event: FocusEvent<HTMLButtonElement>) => {
        if (event.currentTarget.matches(':focus-visible')) setFocused(fact)
      },
      onBlur: () => setFocused(null),
      onClick: () =>
        setSelected((current) => (current === fact ? null : fact)),
    }
  }

  function renderFact(id: StreamFact, label: string, value: string) {
    return (
      <button
        type="button"
        aria-pressed={selected === id}
        className={`week-stream-fact is-${id}${active === id ? ' is-active' : ''}`}
        {...handlers(id)}
      >
        <span className="week-stream-fact-label">{label}</span>
        <span className="week-stream-fact-value">{value}</span>
      </button>
    )
  }

  return (
    <div className="week-stream">
      {intro}
      <div className="week-stream-answer">
        <p className={amountClass}>{leftover}</p>
        <p className="week-stream-caption">
          {t('home.pulse.leftIn', { month: monthName })}
        </p>
        {showDays ? (
          <>
            <HomeMonthStrip
              year={pulse.year}
              month={pulse.month}
              daysRemaining={pulse.daysRemaining}
              over={status === 'over'}
            />
            <div className="week-stream-figures">
              {status === 'fine' ? (
                <p className="week-stream-figure">
                  <strong className="display">
                    {formatMoney(pulse.dailyBudgetCents, currency)}
                  </strong>{' '}
                  <span>{t('home.pulse.perDay')}</span>
                </p>
              ) : null}
              {status === 'over' ? (
                <p className="week-stream-note">{t('home.pulse.overLine')}</p>
              ) : null}
              <p className="week-stream-figure">
                <strong className="display">{pulse.daysRemaining}</strong>{' '}
                <span>
                  {t('home.pulse.daysToGo', { count: pulse.daysRemaining })}
                </span>
              </p>
            </div>
          </>
        ) : null}
      </div>

      <div className="week-stream-side">
        <MoneyStream
          className="week-stream-flow"
          incomeCents={incomeCents}
          expenseCents={expenseCents}
          dimmed={pulse.incomplete}
          active={active}
          label={t('home.pulse.streamAria', { moneyIn, moneyOut, leftover })}
        />
        <div className="week-stream-facts">
          {renderFact('in', t('home.pulse.labelIn'), moneyIn)}
          {renderFact('out', t('home.pulse.labelOut'), moneyOut)}
        </div>
      </div>
    </div>
  )
}
