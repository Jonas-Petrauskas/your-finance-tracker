import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { formatMoney } from '../../../lib/format'
import { monthPath, type MonthRelation } from '../../../lib/homePulse'
import type { MonthListItem } from '../../../lib/types'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Props = {
  month: MonthListItem
  currency: string
  relation: MonthRelation
  justAdded?: boolean
  onDelete: (month: MonthListItem) => void
}

type MonthStats = {
  income: string
  expense: string
  left: string
  cash: string
  leftClass: string
}

function MonthIdentity({
  label,
  status,
}: {
  label: string
  status: string
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-left">
      <p className="truncate text-base font-bold leading-[22px] text-[var(--ink)]">
        {label}
      </p>
      <p className="text-[11px] font-medium leading-[15px] text-[var(--muted)]">
        {status}
      </p>
    </div>
  )
}

export function MonthListRow({
  month,
  currency,
  relation,
  justAdded = false,
  onDelete,
}: Props) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const status = justAdded
    ? t('home.monthRow.copied')
    : t(`home.monthRow.${relation}`)
  const openLabel = t('home.monthRow.openAria', { label: month.label })
  const deleteLabel = t('home.monthRow.deleteAria', { label: month.label })
  const actionsLabel = t('home.monthRow.actions', { label: month.label })
  const href = monthPath(month.year, month.month)
  const handleDelete = () => onDelete(month)

  const stats: MonthStats = {
    income: formatMoney(month.summary.incomeCents, currency),
    expense: formatMoney(month.summary.expenseCents, currency),
    left: formatMoney(month.summary.leftCents, currency),
    cash:
      justAdded && month.bankBalanceCents === 0
        ? t('home.monthRow.cashNotSet')
        : formatMoney(month.bankBalanceCents, currency),
    leftClass:
      month.summary.leftCents < 0 ? 'text-[var(--expense)]' : 'text-[var(--brand)]',
  }

  const mobileStats = (
    [
      ['in', t('home.monthRow.in'), stats.income, 'text-[var(--ink)]'],
      ['out', t('home.monthRow.out'), stats.expense, 'text-[var(--ink)]'],
      ['left', t('home.monthRow.left'), stats.left, stats.leftClass],
      ['cash', t('home.monthRow.cash'), stats.cash, 'text-[var(--ink)]'],
    ] as const
  )

  return (
    <li className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] lg:overflow-hidden">
      <div className="flex flex-col gap-[9px] p-[14px] lg:hidden">
        <div className="flex items-center gap-1.5">
          <Link to={href} className="min-w-0 flex-1" aria-label={openLabel}>
            <MonthIdentity label={month.label} status={status} />
          </Link>
          {justAdded ? null : (
            <ActionsMenu
              label={actionsLabel}
              items={[
                {
                  id: 'open',
                  label: t('home.monthRow.menuOpen'),
                  onSelect: () => navigate(href),
                },
                {
                  id: 'delete',
                  label: t('home.monthRow.delete'),
                  onSelect: handleDelete,
                  tone: 'danger',
                },
              ]}
            />
          )}
        </div>

        <Link to={href} className="flex gap-[5px]" aria-label={openLabel}>
          {mobileStats.map(([key, label, value, className]) => (
            <div key={key} className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <span className="text-[11px] font-medium leading-[15px] text-[var(--muted)]">
                {label}
              </span>
              <span
                className={`truncate text-xs font-bold leading-[17px] ${className}`}
              >
                {value}
              </span>
            </div>
          ))}
        </Link>
      </div>

      <div className="hidden min-h-16 items-center lg:flex">
        <div className="flex min-w-0 flex-1 items-center gap-3 px-[14px] py-3">
          <MonthIdentity label={month.label} status={status} />
          <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-5 text-[var(--ink)]">
            {stats.income}
          </p>
          <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-5 text-[var(--ink)]">
            {stats.expense}
          </p>
          <p
            className={`min-w-0 flex-1 truncate text-[15px] font-bold leading-5 ${stats.leftClass}`}
          >
            {stats.left}
          </p>
          <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-5 text-[var(--ink)]">
            {stats.cash}
          </p>
          {justAdded ? (
            <div className="h-8 w-[70px] shrink-0" />
          ) : (
            <Link
              to={href}
              aria-label={openLabel}
              className="inline-flex h-8 w-[70px] shrink-0 items-center justify-center rounded-lg bg-[var(--panel-raised)] px-[11px] text-[12px] font-semibold leading-4 text-[var(--brand)]"
            >
              {t('home.monthRow.open')}
            </Link>
          )}
        </div>

        <div className="flex h-16 w-[90px] shrink-0 items-center justify-center bg-[var(--panel-raised)]">
          {justAdded ? null : (
            <button
              type="button"
              onClick={handleDelete}
              aria-label={deleteLabel}
              className="inline-flex h-11 w-[67px] items-center justify-center rounded-lg border border-[var(--expense-border)] bg-[var(--expense-soft)] px-[11px] text-[12px] font-semibold leading-4 text-[var(--expense)]"
            >
              {t('home.monthRow.delete')}
            </button>
          )}
        </div>
      </div>
    </li>
  )
}
