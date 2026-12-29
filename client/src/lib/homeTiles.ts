import i18n from '../i18n'
import { formatMoney } from './format'
import {
  billDayLabel,
  isBillPastDue,
  monthTabPath,
  type HomePulseSnapshot,
} from './homePulse'
import type { RecurringItem, Transaction } from './types'

export type HomeTile = {
  key: 'scheduled' | 'transactions'
  to: string
  title: string
  name: string
  hint: string
  amount?: string
}

type Params = {
  pulse: HomePulseSnapshot
  currency: string
  items: RecurringItem[]
  transactions: Transaction[]
  today?: Date
}

function billTile({ pulse, currency, items, today }: Params): HomeTile {
  const { year, month } = pulse
  const to = monthTabPath(year, month, 'scheduled')
  const bill = pulse.unpaidSoon[0]
  if (!bill) {
    return {
      key: 'scheduled',
      to,
      title: i18n.t('home.squares.scheduled'),
      name: i18n.t('home.squares.scheduledCount', {
        count: items.filter((item) => item.active).length,
      }),
      hint: i18n.t('home.squares.scheduledClear'),
    }
  }
  const date = billDayLabel(year, month, bill.billingDay, i18n.language)
  return {
    key: 'scheduled',
    to,
    title: i18n.t('home.squares.nextBill'),
    name: bill.name,
    hint: isBillPastDue(year, month, bill.billingDay, today)
      ? i18n.t('home.squares.billWasDue', { date })
      : i18n.t('home.squares.billDue', { date }),
    amount: formatMoney(bill.amountCents, currency),
  }
}

function transactionTile({ pulse, currency, transactions }: Params): HomeTile {
  const { year, month } = pulse
  const to = monthTabPath(year, month, 'transactions')
  const latest = [...transactions].sort(
    (a, b) => b.occurredOn - a.occurredOn || a.name.localeCompare(b.name),
  )[0]
  if (!latest) {
    return {
      key: 'transactions',
      to,
      title: i18n.t('home.squares.transactions'),
      name: i18n.t('home.squares.transactionsEmpty'),
      hint: i18n.t('home.squares.transactionsHint'),
    }
  }
  return {
    key: 'transactions',
    to,
    title: i18n.t('home.squares.latestTransaction'),
    name: latest.name,
    hint: billDayLabel(year, month, latest.occurredOn, i18n.language),
    amount: formatMoney(
      latest.kind === 'EXPENSE' ? -latest.amountCents : latest.amountCents,
      currency,
    ),
  }
}

/** Next bill and latest transaction, ready to show on Home. */
export function homeTiles(params: Params): HomeTile[] {
  return [billTile(params), transactionTile(params)]
}
