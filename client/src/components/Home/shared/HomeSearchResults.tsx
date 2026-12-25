import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { formatMoney } from '../../../lib/format'
import { billDayLabel, monthPath, monthTabPath } from '../../../lib/homePulse'
import type {
  BillHit,
  HomeSearchResults as Results,
  TransactionHit,
} from '../../../lib/homeSearch'
import { clampBillingDay } from '../../../lib/runway'
import { categoryLabel } from '../../../lib/types'

type Props = {
  query: string
  results: Results | null
  currency: string
  loading: boolean
  error: boolean
  onRetry: () => void
}

type Row = {
  id: string
  to: string
  name: string
  hint: string | null
  amountCents: number | null
}

const GROUP_LIMIT = 4

export function HomeSearchResults({
  query,
  results,
  currency,
  loading,
  error,
  onRetry,
}: Props) {
  const { t, i18n } = useTranslation()
  const [expanded, setExpanded] = useState({ query, keys: [] as string[] })
  const expandedKeys = expanded.query === query ? expanded.keys : []
  const searching = query.trim() !== ''

  function transactionRow({ month, transaction }: TransactionHit): Row {
    const day = billDayLabel(
      month.year,
      month.month,
      transaction.occurredOn,
      i18n.language,
    )
    const kind =
      transaction.kind === 'TRANSFER'
        ? t('home.search.transfer')
        : categoryLabel(transaction.category)
    return {
      id: transaction.id,
      to: monthTabPath(month.year, month.month, 'transactions'),
      name: transaction.name,
      hint: `${day} · ${kind}`,
      amountCents:
        transaction.kind === 'EXPENSE'
          ? -transaction.amountCents
          : transaction.amountCents,
    }
  }

  function billRow({ month, item }: BillHit): Row {
    const income = item.direction === 'INCOME'
    const status = !item.active
      ? 'off'
      : item.paid
        ? income ? 'received' : 'paid'
        : income ? 'expected' : 'unpaid'
    const when =
      item.billingDay == null
        ? month.label
        : billDayLabel(
            month.year,
            month.month,
            clampBillingDay(item.billingDay, month.year, month.month),
            i18n.language,
          )
    return {
      id: item.id,
      to: monthTabPath(month.year, month.month, 'scheduled'),
      name: item.name,
      hint: `${when} · ${t(`home.search.${status}`)}`,
      amountCents: income ? item.amountCents : -item.amountCents,
    }
  }

  const groups = results
    ? [
        {
          key: 'transactions',
          title: t(searching ? 'home.search.transactions' : 'home.search.latest'),
          rows: results.transactions.map(transactionRow),
        },
        {
          key: 'bills',
          title: t('home.search.bills'),
          rows: results.bills.map(billRow),
        },
        {
          key: 'months',
          title: t('home.search.months'),
          rows: results.months.map((month): Row => ({
            id: month.id,
            to: monthPath(month.year, month.month),
            name: month.label,
            hint: null,
            amountCents: null,
          })),
        },
      ].filter((group) => group.rows.length > 0)
    : []
  const total = groups.reduce((sum, group) => sum + group.rows.length, 0)

  return (
    <div
      className="home-search-panel"
      role="region"
      aria-label={t('home.search.results')}
    >
      <p className="sr-only" role="status">
        {searching && results ? t('home.search.count', { count: total }) : ''}
      </p>
      {loading ? (
        <p className="home-search-note">{t('home.search.loading')}</p>
      ) : null}
      {error ? (
        <div className="home-search-note" role="alert">
          <p>{t('home.search.error')}</p>
          <button type="button" onClick={onRetry} className="home-search-more">
            {t('common.retry')}
          </button>
        </div>
      ) : null}
      {results && total === 0 ? (
        <p className="home-search-note">
          {t(searching ? 'home.search.none' : 'home.search.start')}
        </p>
      ) : null}
      {groups.map((group) => {
        const all = expandedKeys.includes(group.key)
        const rows = all ? group.rows : group.rows.slice(0, GROUP_LIMIT)
        return (
          <section key={group.key} aria-label={group.title}>
            <h2 className="home-search-heading">{group.title}</h2>
            <ul>
              {rows.map((row) => (
                <li key={row.id}>
                  <Link to={row.to} className="home-search-row">
                    <span className="home-search-text">
                      <span className="home-search-name">{row.name}</span>
                      {row.hint ? (
                        <span className="home-search-hint">{row.hint}</span>
                      ) : null}
                    </span>
                    {row.amountCents != null ? (
                      <span className="home-search-amount">
                        {formatMoney(row.amountCents, currency)}
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
            {rows.length < group.rows.length ? (
              <button
                type="button"
                className="home-search-more"
                onClick={(event) => {
                  // The button goes away, so focus moves to the first new row.
                  const list = event.currentTarget.previousElementSibling
                  setExpanded({ query, keys: [...expandedKeys, group.key] })
                  requestAnimationFrame(() =>
                    list
                      ?.querySelectorAll<HTMLElement>('.home-search-row')
                      [GROUP_LIMIT]?.focus(),
                  )
                }}
              >
                {t('home.search.showAll', { count: group.rows.length })}
              </button>
            ) : null}
          </section>
        )
      })}
    </div>
  )
}
