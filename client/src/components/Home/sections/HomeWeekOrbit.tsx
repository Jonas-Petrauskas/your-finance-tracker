import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { spendShare } from '../../../lib/spendShare'

type Fact = 'in' | 'out' | 'leftover'

type Props = {
  monthName: string
  daysRemaining: number
  incomeCents: number
  expenseCents: number
  leftCents: number
  dailyBudgetCents: number
  currency: string
  incomplete: boolean
  negative: boolean
}

const RADIUS = 78
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function arcStyle(
  startUnits: number,
  lengthUnits: number,
  totalUnits: number,
  inset = 0,
  minLength = 2,
) {
  const rawLength = (CIRCUMFERENCE * lengthUnits) / totalUnits
  const rawStart = (CIRCUMFERENCE * startUnits) / totalUnits
  const gap = Math.min(inset, rawLength / 4)
  const length = Math.max(minLength, rawLength - gap * 2)
  const start = rawStart + gap
  return {
    strokeDasharray: `${length} ${CIRCUMFERENCE}`,
    strokeDashoffset: `${-start}`,
  }
}

export function HomeWeekOrbit({
  monthName,
  daysRemaining,
  incomeCents,
  expenseCents,
  leftCents,
  dailyBudgetCents,
  currency,
  incomplete,
  negative,
}: Props) {
  const { t } = useTranslation()
  const [hovered, setHovered] = useState<Fact | null>(null)
  const [focused, setFocused] = useState<Fact | null>(null)
  const [selected, setSelected] = useState<Fact | null>(null)
  const active = focused ?? hovered ?? selected
  const share = spendShare(incomeCents, expenseCents)
  const leftover = formatMoney(leftCents, currency)
  const moneyIn = formatMoney(incomeCents, currency)
  const moneyOut = formatMoney(expenseCents, currency)
  const daily = formatMoney(dailyBudgetCents, currency)
  const bothArcs = share.spentShare > 0 && share.leftoverShare > 0

  const facts: { id: Fact; label: string; value: string }[] = [
    { id: 'in', label: t('home.pulse.labelIn'), value: moneyIn },
    { id: 'out', label: t('home.pulse.labelOut'), value: moneyOut },
    { id: 'leftover', label: t('home.pulse.labelLeftover'), value: leftover },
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
                  moneyIn,
                  moneyOut,
                  leftover,
                  count: daysRemaining,
                  month: monthName,
                })
              : t('home.pulse.orbitAria', {
                  moneyIn,
                  moneyOut,
                  leftover,
                  daily,
                  count: daysRemaining,
                  month: monthName,
                })
          }
        >
          <circle
            className="week-orbit-well"
            cx="100"
            cy="100"
            r="64"
            {...bind('leftover')}
          />
          <g transform="rotate(-90 100 100)">
            <circle
              className="week-orbit-track"
              cx="100"
              cy="100"
              r={RADIUS}
            />
            {share.totalCents > 0 && share.spentShare > 0 ? (
              <circle
                className="week-orbit-arc is-spent"
                cx="100"
                cy="100"
                r={RADIUS}
                style={arcStyle(
                  0,
                  share.spentCents,
                  share.totalCents,
                  bothArcs ? 2.5 : 0,
                  10,
                )}
                {...bind('out')}
              />
            ) : null}
            {share.totalCents > 0 && share.leftoverShare > 0 ? (
              <circle
                className="week-orbit-arc is-left"
                cx="100"
                cy="100"
                r={RADIUS}
                style={arcStyle(
                  share.spentCents,
                  Math.max(0, share.totalCents - share.spentCents),
                  share.totalCents,
                  bothArcs ? 2.5 : 0,
                  10,
                )}
                {...bind('leftover')}
              />
            ) : null}
          </g>
        </svg>
        <div className="week-orbit-center">
          <p
            className={`week-check-amount display font-bold leading-none tracking-[-0.03em] ${
              leftCents < 0 ? 'text-[var(--expense)]' : 'text-[var(--ink)]'
            }`}
          >
            {leftover}
          </p>
          <p className="week-orbit-caption">{t('home.pulse.leftCaption')}</p>
        </div>
      </div>

      <div className="week-orbit-side">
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
                <span className="week-orbit-fact-label">{fact.label}</span>
                <span className="week-orbit-fact-value">{fact.value}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="week-orbit-days">
          {incomplete
            ? t('home.pulse.factDays', {
                count: daysRemaining,
                month: monthName,
              })
            : t('home.pulse.dailyDays', {
                daily,
                count: daysRemaining,
                month: monthName,
              })}
        </p>
      </div>
    </div>
  )
}
