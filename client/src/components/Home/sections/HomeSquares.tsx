import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import {
  billDayLabel,
  isBillPastDue,
  monthTabPath,
  type HomePulseSnapshot,
} from '../../../lib/homePulse'
import type { RecurringItem, Transaction } from '../../../lib/types'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
  items: RecurringItem[]
  transactions: Transaction[]
}

type Tile = {
  key: 'scheduled' | 'transactions'
  title: string
  name: string
  hint: string
  amount: string | null
}

export function HomeSquares({ pulse, currency, items, transactions }: Props) {
  const { t, i18n } = useTranslation()
  const { year, month } = pulse
  const dayLabel = (day: number) => billDayLabel(year, month, day, i18n.language)

  function billTile(): Tile {
    const bill = pulse.unpaidSoon[0]
    if (!bill) {
      return {
        key: 'scheduled',
        title: t('home.squares.scheduled'),
        name: t('home.squares.scheduledCount', {
          count: items.filter((item) => item.active).length,
        }),
        hint: t('home.squares.scheduledClear'),
        amount: null,
      }
    }
    const hintKey = isBillPastDue(year, month, bill.billingDay)
      ? 'home.squares.billWasDue'
      : 'home.squares.billDue'
    return {
      key: 'scheduled',
      title: t('home.squares.nextBill'),
      name: bill.name,
      hint: t(hintKey, { date: dayLabel(bill.billingDay) }),
      amount: formatMoney(bill.amountCents, currency),
    }
  }

  function transactionTile(): Tile {
    const latest = [...transactions].sort(
      (a, b) => b.occurredOn - a.occurredOn || a.name.localeCompare(b.name),
    )[0]
    if (!latest) {
      return {
        key: 'transactions',
        title: t('home.squares.transactions'),
        name: t('home.squares.transactionsEmpty'),
        hint: t('home.squares.transactionsHint'),
        amount: null,
      }
    }
    return {
      key: 'transactions',
      title: t('home.squares.latestTransaction'),
      name: latest.name,
      hint: dayLabel(latest.occurredOn),
      amount: formatMoney(
        latest.kind === 'EXPENSE' ? -latest.amountCents : latest.amountCents,
        currency,
      ),
    }
  }

  return (
    <section className="home-tiles" aria-label={t('home.squares.aria')}>
      {[billTile(), transactionTile()].map((tile) => (
        <Link
          key={tile.key}
          to={monthTabPath(year, month, tile.key)}
          className="home-tile"
        >
          <div className="home-tile-body">
            <p className="home-tile-label">{tile.title}</p>
            <p className="home-tile-name display">{tile.name}</p>
            <p className="home-tile-label">{tile.hint}</p>
          </div>
          {tile.amount ? <p className="home-tile-amount">{tile.amount}</p> : null}
          <svg
            className="home-tile-arrow"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 10h12M11 5l5 5-5 5" />
          </svg>
        </Link>
      ))}
    </section>
  )
}
