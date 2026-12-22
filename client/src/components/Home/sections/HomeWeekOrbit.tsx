import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { daysInMonth } from '../../../lib/runway'

type Fact = 'leftover' | 'days' | 'today' | 'passed' | 'cash'

type Props = {
  year: number
  month: number
  monthName: string
  daysRemaining: number
  leftCents: number
  cashCents: number
  currency: string
  incomplete: boolean
  negative: boolean
  amountLabel: string
  perDayLabel: string
}

const RADIUS = 78
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function arcStyle(
  startDays: number,
  lengthDays: number,
  totalDays: number,
  inset = 0,
) {
  const rawLength = (CIRCUMFERENCE * lengthDays) / totalDays
  const rawStart = (CIRCUMFERENCE * startDays) / totalDays
  const gap = Math.min(inset, rawLength / 4)
  const length = Math.max(2, rawLength - gap * 2)
  const start = rawStart + gap
  return {
    strokeDasharray: `${length} ${CIRCUMFERENCE}`,
    strokeDashoffset: `${-start}`,
  }
}

export function HomeWeekOrbit({
  year,
  month,
  monthName,
  daysRemaining,
  leftCents,
  cashCents,
  currency,
  incomplete,
  negative,
  amountLabel,
  perDayLabel,
}: Props) {
  const { t } = useTranslation()
  const [hovered, setHovered] = useState<Fact | null>(null)
  const [focused, setFocused] = useState<Fact | null>(null)
  const [selected, setSelected] = useState<Fact | null>(null)
  const active = focused ?? hovered ?? selected
  const totalDays = daysInMonth(year, month)
  const passedDays = Math.max(0, totalDays - daysRemaining)
  const laterDays = incomplete ? daysRemaining : Math.max(0, daysRemaining - 1)
  const leftover = formatMoney(leftCents, currency)
  const cash = formatMoney(cashCents, currency)

  const facts: { id: Fact; label: string }[] = [
    { id: 'leftover', label: t('home.pulse.labelLeftover') },
    {
      id: 'days',
      label: t('home.pulse.factDays', { count: daysRemaining, month: monthName }),
    },
    ...(incomplete
      ? []
      : [{ id: 'today' as const, label: t('home.pulse.factToday') }]),
    ...(passedDays > 0
      ? [{ id: 'passed' as const, label: t('home.pulse.factPassed', { count: passedDays }) }]
      : []),
  ]

  function bind(fact: Fact) {
    return {
      onMouseEnter: () => setHovered(fact),
      onMouseLeave: () => setHovered((current) => (current === fact ? null : current)),
      onFocus: () => setFocused(fact),
      onBlur: () => setFocused((current) => (current === fact ? null : current)),
    }
  }

  function press(fact: Fact) {
    return {
      ...bind(fact),
      'aria-pressed': selected === fact,
      onClick: () =>
        setSelected((current) => (current === fact ? null : fact)),
    }
  }

  return (
    <div
      className={`week-orbit${active ? ` is-${active}` : ''}${
        negative ? ' is-negative' : ''
      }${incomplete ? ' is-incomplete' : ''}`}
    >
      <div className="week-orbit-stage">
        <svg
          className="week-orbit-svg"
          viewBox="0 0 200 200"
          role="img"
          aria-label={
            incomplete
              ? t('home.pulse.orbitIncompleteAria', {
                  count: daysRemaining,
                  month: monthName,
                })
              : t('home.pulse.orbitAria', {
                  count: daysRemaining,
                  month: monthName,
                  leftover,
                })
          }
        >
          <circle
            className="week-orbit-well"
            cx="100"
            cy="100"
            r="58"
            {...bind('leftover')}
          />
          <g transform="rotate(-90 100 100)">
            {passedDays > 0 ? (
              <circle
                className="week-orbit-arc is-passed"
                cx="100"
                cy="100"
                r={RADIUS}
                style={arcStyle(0, passedDays, totalDays)}
                {...bind('passed')}
              />
            ) : null}
            {incomplete ? (
              <circle
                className="week-orbit-arc is-left"
                cx="100"
                cy="100"
                r={RADIUS}
                style={arcStyle(passedDays, daysRemaining, totalDays)}
                {...bind('days')}
              />
            ) : (
              <>
                <circle
                  className="week-orbit-arc is-today"
                  cx="100"
                  cy="100"
                  r={RADIUS}
                  style={arcStyle(passedDays, 1, totalDays, 2.5)}
                  {...bind('today')}
                />
                {laterDays > 0 ? (
                  <circle
                    className="week-orbit-arc is-left"
                    cx="100"
                    cy="100"
                    r={RADIUS}
                    style={arcStyle(passedDays + 1, laterDays, totalDays)}
                    {...bind('days')}
                  />
                ) : null}
              </>
            )}
          </g>
        </svg>
        <div className="week-orbit-center">
          {amountLabel ? (
            <p
              className={`week-check-amount display font-bold leading-none tracking-[-0.03em] ${
                negative ? 'text-[var(--expense)]' : 'text-[var(--ink)]'
              }`}
            >
              {amountLabel}
            </p>
          ) : null}
          <p className="week-orbit-caption">{perDayLabel}</p>
          {incomplete ? null : (
            <p className="week-orbit-leftover">
              {t('home.pulse.factLeftover', { leftover })}
            </p>
          )}
        </div>
      </div>

      <div className="week-orbit-side">
        <button
          type="button"
          className="week-orbit-cash"
          {...press('cash')}
        >
          {t('home.pulse.cashBeside', { cash })}
        </button>
        <ul className="week-orbit-facts">
          {facts.map((fact) => (
            <li key={fact.id}>
              <button
                type="button"
                className={`week-orbit-fact is-${fact.id}${
                  active === fact.id ? ' is-active' : ''
                }`}
                {...press(fact.id)}
              >
                {fact.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
