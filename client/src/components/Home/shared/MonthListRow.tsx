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

export function MonthListRow({
  month,
  currency,
  relation,
  justAdded = false,
  onDelete,
}: Props) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const href = monthPath(month.year, month.month)
  const { leftCents } = month.summary
  // The week check above already shows this month's numbers.
  const isCurrent = relation === 'current'
  const detail = justAdded
    ? t('home.monthRow.copied')
    : isCurrent
      ? t('home.monthRow.current')
      : t('home.monthRow.left', { amount: formatMoney(leftCents, currency) })
  const isNegative = !justAdded && !isCurrent && leftCents < 0

  return (
    <li className="home-month">
      <Link to={href} className="home-month-link">
        <span className="home-month-name">{month.label}</span>
        <span className={`home-month-detail${isNegative ? ' is-negative' : ''}`}>
          {detail}
        </span>
      </Link>
      <ActionsMenu
        label={t('home.monthRow.actions', { label: month.label })}
        items={[
          {
            id: 'open',
            label: t('home.monthRow.menuOpen'),
            onSelect: () => navigate(href),
          },
          {
            id: 'delete',
            label: t('home.monthRow.delete'),
            onSelect: () => onDelete(month),
            tone: 'danger',
          },
        ]}
      />
    </li>
  )
}
