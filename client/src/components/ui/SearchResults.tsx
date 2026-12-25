import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { SearchGroup } from '../../lib/types'

type Props = {
  query: string
  /** Null until there is something to search. */
  groups: SearchGroup[] | null
  loading: boolean
  error: boolean
  emptyMessage: string
  onRetry: () => void
}

const GROUP_LIMIT = 4

/** Grouped result links for `SearchBox`. */
export function SearchResults({
  query,
  groups,
  loading,
  error,
  emptyMessage,
  onRetry,
}: Props) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState({ query, keys: [] as string[] })
  const expandedKeys = expanded.query === query ? expanded.keys : []
  const total = groups?.reduce((sum, group) => sum + group.rows.length, 0) ?? 0

  return (
    <div
      className="search-panel"
      role="region"
      aria-label={t('common.search.results')}
    >
      <p className="sr-only" role="status">
        {query.trim() && groups ? t('common.search.count', { count: total }) : ''}
      </p>
      {loading ? (
        <p className="search-note">{t('common.loading')}</p>
      ) : null}
      {error ? (
        <div className="search-note" role="alert">
          <p>{t('common.search.error')}</p>
          <button type="button" onClick={onRetry} className="search-more">
            {t('common.retry')}
          </button>
        </div>
      ) : null}
      {groups && total === 0 ? (
        <p className="search-note">{emptyMessage}</p>
      ) : null}
      {groups?.map((group) => {
        const rows = expandedKeys.includes(group.key)
          ? group.rows
          : group.rows.slice(0, GROUP_LIMIT)
        return (
          <section key={group.key} aria-label={group.title}>
            <h2 className="search-heading">{group.title}</h2>
            <ul>
              {rows.map((row) => (
                <li key={row.id}>
                  <Link to={row.to} className="search-row">
                    <span className="search-row-text">
                      <span className="search-row-name">{row.name}</span>
                      {row.hint ? (
                        <span className="search-row-hint">{row.hint}</span>
                      ) : null}
                    </span>
                    {row.amount ? (
                      <span className="search-row-amount">{row.amount}</span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
            {rows.length < group.rows.length ? (
              <button
                type="button"
                className="search-more"
                onClick={(event) => {
                  // The button goes away, so focus moves to the first new row.
                  const list = event.currentTarget.previousElementSibling
                  setExpanded({ query, keys: [...expandedKeys, group.key] })
                  requestAnimationFrame(() =>
                    list
                      ?.querySelectorAll<HTMLElement>('.search-row')
                      [GROUP_LIMIT]?.focus(),
                  )
                }}
              >
                {t('common.search.showAll', { count: group.rows.length })}
              </button>
            ) : null}
          </section>
        )
      })}
    </div>
  )
}
