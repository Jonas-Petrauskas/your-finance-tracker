import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import iconArrow from '../../../assets/home/icon-arrow.svg'
import iconDots from '../../../assets/home/icon-dots.svg'
import { formatMoney } from '../../../lib/format'
import { monthPath, type MonthRelation } from '../../../lib/homePulse'
import type { MonthListItem } from '../../../lib/types'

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
  href,
}: {
  label: string
  status: string
  href: string
}) {
  return (
    <Link to={href} className="flex min-w-0 flex-1 flex-col gap-0.5 text-left">
      <p className="truncate text-base font-bold leading-[22px] text-[#202a20]">
        {label}
      </p>
      <p className="text-[11px] font-medium leading-[15px] text-[#526054]">
        {status}
      </p>
    </Link>
  )
}

function MobileActions({
  isCurrent,
  href,
  openLabel,
  deleteLabel,
  onDelete,
}: {
  isCurrent: boolean
  href: string
  openLabel: string
  deleteLabel: string
  onDelete: () => void
}) {
  if (isCurrent) {
    return (
      <Link
        to={href}
        aria-label={openLabel}
        className="flex shrink-0 items-center rounded-[7px] bg-[#e9f1db] p-[7px]"
      >
        <img src={iconArrow} alt="" width={17} height={17} className="size-[17px]" />
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={onDelete}
      aria-label={deleteLabel}
      title={deleteLabel}
      className="flex shrink-0 items-center rounded-[7px] bg-[#f0f2e9] p-[7px]"
    >
      <img src={iconDots} alt="" width={17} height={17} className="size-[17px]" />
    </button>
  )
}

function DesktopActions({
  isCurrent,
  href,
  openLabel,
  deleteLabel,
  onDelete,
}: {
  isCurrent: boolean
  href: string
  openLabel: string
  deleteLabel: string
  onDelete: () => void
}) {
  const { t } = useTranslation()
  const className =
    'rounded-[10px] border border-[#dbdfd3] bg-white px-[9px] py-[7px] text-[12px] font-semibold leading-[17px] text-[#202a20]'

  // Current → Open; older/upcoming → Delete (row title still opens the month).
  if (isCurrent) {
    return (
      <Link to={href} className={className} aria-label={openLabel}>
        {t('home.monthRow.open')}
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={onDelete}
      className={className}
      aria-label={deleteLabel}
    >
      {t('home.monthRow.delete')}
    </button>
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
  const isCurrent = relation === 'current'
  const status = justAdded
    ? t('home.monthRow.copied')
    : t(`home.monthRow.${relation}`)
  const openLabel = t('home.monthRow.openAria', { label: month.label })
  const deleteLabel = t('home.monthRow.deleteAria', { label: month.label })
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
      month.summary.leftCents < 0 ? 'text-[#d6453a]' : 'text-[#233b2b]',
  }

  const mobileStats = (
    [
      ['in', t('home.monthRow.in'), stats.income, 'text-[#202a20]'],
      ['out', t('home.monthRow.out'), stats.expense, 'text-[#202a20]'],
      ['left', t('home.monthRow.left'), stats.left, stats.leftClass],
      ['cash', t('home.monthRow.cash'), stats.cash, 'text-[#202a20]'],
    ] as const
  )

  return (
    <li className="rounded-2xl border border-[#dbdfd3] bg-white p-[14px]">
      <div className="flex flex-col gap-[9px] lg:hidden">
        <div className="flex items-center gap-1.5">
          <MonthIdentity label={month.label} status={status} href={href} />
          {justAdded ? null : (
            <MobileActions
              isCurrent={isCurrent}
              href={href}
              openLabel={openLabel}
              deleteLabel={deleteLabel}
              onDelete={handleDelete}
            />
          )}
        </div>

        <Link to={href} className="flex gap-[5px]" aria-label={openLabel}>
          {mobileStats.map(([key, label, value, className]) => (
            <div key={key} className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <span className="text-[11px] font-medium leading-[15px] text-[#526054]">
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

      <div className="hidden items-center gap-3 lg:flex">
        <MonthIdentity label={month.label} status={status} href={href} />
        <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-[21px] text-[#202a20]">
          {stats.income}
        </p>
        <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-[21px] text-[#202a20]">
          {stats.expense}
        </p>
        <p
          className={`min-w-0 flex-1 truncate text-[15px] font-bold leading-[21px] ${stats.leftClass}`}
        >
          {stats.left}
        </p>
        <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-[21px] text-[#202a20]">
          {stats.cash}
        </p>
        <div className="flex w-[67px] shrink-0 items-center">
          {justAdded ? null : (
            <DesktopActions
              isCurrent={isCurrent}
              href={href}
              openLabel={openLabel}
              deleteLabel={deleteLabel}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
    </li>
  )
}
