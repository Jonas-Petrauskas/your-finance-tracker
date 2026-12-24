import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { WeekLiquidSphere } from './WeekLiquidSphere'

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
  const leftover = formatMoney(leftCents, currency)
  const moneyIn = formatMoney(incomeCents, currency)
  const moneyOut = formatMoney(expenseCents, currency)
  const daily = formatMoney(dailyBudgetCents, currency)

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

  const sphereLabel = incomplete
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

  return (
    <div
      className={`week-orbit${active ? ` is-${active}` : ''}${
        negative ? ' is-negative' : ''
      }${incomplete ? ' is-incomplete' : ''}`}
    >
      <div className="week-orbit-stage">
        <WeekLiquidSphere
          incomeCents={incomeCents}
          expenseCents={expenseCents}
          incomplete={incomplete}
          negative={negative}
          label={sphereLabel}
        />
        <div className="week-orbit-readout">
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
