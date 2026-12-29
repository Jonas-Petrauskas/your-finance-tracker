import i18n from '../i18n'
import { billDayLabel, monthPath, monthTabPath } from './homePulse'
import type { BillHit, HomeSearchResults, TransactionHit } from './homeSearch'
import { clampBillingDay } from './runway'
import {
  categoryLabel,
  type RecurringItem,
  type SearchGroup,
  type SearchRow,
} from './types'

type Money = (amountCents: number) => string

function billStatusKey(item: RecurringItem) {
  if (!item.active) return 'off'
  if (item.direction === 'INCOME') return item.paid ? 'received' : 'expected'
  return item.paid ? 'paid' : 'unpaid'
}

function transactionRow(
  { month, transaction }: TransactionHit,
  money: Money,
): SearchRow {
  const { year, month: number } = month
  const day = billDayLabel(year, number, transaction.occurredOn, i18n.language)
  const kind =
    transaction.kind === 'TRANSFER'
      ? i18n.t('home.search.transfer')
      : categoryLabel(transaction.category)
  return {
    id: transaction.id,
    to: monthTabPath(year, number, 'transactions'),
    name: transaction.name,
    hint: `${day} · ${kind}`,
    amount: money(
      transaction.kind === 'EXPENSE'
        ? -transaction.amountCents
        : transaction.amountCents,
    ),
  }
}

function billRow({ month, item }: BillHit, money: Money): SearchRow {
  const { year, month: number } = month
  const when =
    item.billingDay == null
      ? month.label
      : billDayLabel(
          year,
          number,
          clampBillingDay(item.billingDay, year, number),
          i18n.language,
        )
  return {
    id: item.id,
    to: monthTabPath(year, number, 'scheduled'),
    name: item.name,
    hint: `${when} · ${i18n.t(`home.search.${billStatusKey(item)}`)}`,
    amount: money(
      item.direction === 'INCOME' ? item.amountCents : -item.amountCents,
    ),
  }
}

/** Turns search hits into rows to show, leaving out empty groups. */
export function homeSearchGroups(
  results: HomeSearchResults,
  { searching, money }: { searching: boolean; money: Money },
): SearchGroup[] {
  return [
    {
      key: 'transactions',
      title: i18n.t(
        searching ? 'home.search.transactions' : 'home.search.latest',
      ),
      rows: results.transactions.map((hit) => transactionRow(hit, money)),
    },
    {
      key: 'bills',
      title: i18n.t('home.search.bills'),
      rows: results.bills.map((hit) => billRow(hit, money)),
    },
    {
      key: 'months',
      title: i18n.t('home.search.months'),
      rows: results.months.map((month) => ({
        id: month.id,
        to: monthPath(month.year, month.month),
        name: month.label,
      })),
    },
  ].filter((group) => group.rows.length > 0)
}
