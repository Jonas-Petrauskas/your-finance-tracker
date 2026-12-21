import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { monthTabPath, type HomePulseSnapshot } from '../../../lib/homePulse'
import type { RecurringItem, Transaction } from '../../../lib/types'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
  items: RecurringItem[]
  transactions: Transaction[]
}

export function HomeSquares({ pulse, currency, items, transactions }: Props) {
  const { t } = useTranslation()
  const nextBill = pulse.unpaidSoon[0]
  const recent = [...transactions]
    .sort((a, b) => b.occurredOn - a.occurredOn || a.name.localeCompare(b.name))
    .slice(0, 2)
  const scheduledCount = items.filter((item) => item.active).length

  const squares = [
    {
      key: 'wealth',
      title: t('home.squares.wealth'),
      value: formatMoney(pulse.wealthCents, currency),
      hint: t('home.squares.wealthHint'),
      to: monthTabPath(pulse.year, pulse.month, 'wealth'),
    },
    {
      key: 'cashflow',
      title: t('home.squares.cashFlow'),
      value: formatMoney(pulse.leftCents, currency),
      hint: t('home.squares.cashFlowHint'),
      to: monthTabPath(pulse.year, pulse.month, 'overview'),
    },
    {
      key: 'scheduled',
      title: t('home.squares.scheduled'),
      value: nextBill
        ? nextBill.name
        : t('home.squares.scheduledCount', { count: scheduledCount }),
      hint: nextBill
        ? t('home.squares.scheduledDue', {
            amount: formatMoney(nextBill.amountCents, currency),
          })
        : t('home.squares.scheduledClear'),
      to: monthTabPath(pulse.year, pulse.month, 'scheduled'),
    },
    {
      key: 'transactions',
      title: t('home.squares.transactions'),
      value:
        recent[0] != null
          ? recent[0].name
          : t('home.squares.transactionsEmpty'),
      hint:
        recent[0] != null
          ? formatMoney(
              recent[0].kind === 'EXPENSE'
                ? -recent[0].amountCents
                : recent[0].amountCents,
              currency,
            )
          : t('home.squares.transactionsHint'),
      to: monthTabPath(pulse.year, pulse.month, 'transactions'),
    },
  ] as const

  return (
    <section
      className="grid grid-cols-2 gap-3 lg:gap-4"
      aria-label={t('home.squares.aria')}
    >
      {squares.map((square) => (
        <Link
          key={square.key}
          to={square.to}
          className="flex min-h-[132px] flex-col gap-2 rounded-[18px] border border-[var(--line)] bg-[var(--panel-raised)] p-4 lg:min-h-[168px] lg:p-5"
        >
          <p className="text-[13px] font-medium text-[var(--muted)]">
            {square.title}
          </p>
          <p className="display text-[22px] font-bold leading-7 text-[var(--ink)] lg:text-[26px]">
            {square.value}
          </p>
          <p className="mt-auto text-[13px] leading-5 text-[var(--muted)]">
            {square.hint}
          </p>
        </Link>
      ))}
    </section>
  )
}
