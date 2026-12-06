import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import iconDots from '../../../assets/home/icon-dots.svg'
import { formatMoney } from '../../../lib/format'
import { monthPath, type MonthRelation } from '../../../lib/homePulse'
import type { MonthListItem } from '../../../lib/types'

type Props = {
  month: MonthListItem
  currency: string
  relation: MonthRelation
  justAdded?: boolean
  menuOpen: boolean
  onMenuOpenChange: (open: boolean) => void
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
      <p className="truncate text-base font-bold leading-[22px] text-[#202a20]">
        {label}
      </p>
      <p className="text-[11px] font-medium leading-[15px] text-[#526054]">
        {status}
      </p>
    </div>
  )
}

function MobileActions({
  href,
  actionsLabel,
  open,
  onOpenChange,
  onDelete,
}: {
  href: string
  actionsLabel: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onDelete: () => void
}) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node | null
      if (target && rootRef.current?.contains(target)) return
      onOpenChange(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, onOpenChange])

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        aria-label={actionsLabel}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => onOpenChange(!open)}
        className="flex items-center rounded-[7px] bg-[#f0f2e9] p-[7px]"
      >
        <img
          src={iconDots}
          alt=""
          width={17}
          height={17}
          className="size-[17px]"
        />
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute top-full right-0 z-30 mt-1 min-w-[140px] overflow-hidden rounded-[10px] border border-[#dbdfd3] bg-white py-1 shadow-sm"
        >
          <button
            type="button"
            role="menuitem"
            className="block w-full px-3 py-2 text-left text-sm text-[#202a20]"
            onClick={() => {
              onOpenChange(false)
              navigate(href)
            }}
          >
            {t('home.monthRow.menuOpen')}
          </button>
          <button
            type="button"
            role="menuitem"
            className="block w-full px-3 py-2 text-left text-sm text-[#d6453a]"
            onClick={() => {
              onOpenChange(false)
              onDelete()
            }}
          >
            {t('home.monthRow.delete')}
          </button>
        </div>
      ) : null}
    </div>
  )
}

export function MonthListRow({
  month,
  currency,
  relation,
  justAdded = false,
  menuOpen,
  onMenuOpenChange,
  onDelete,
}: Props) {
  const { t } = useTranslation()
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
    <li
      className={`rounded-[14px] border border-[#dbdfd3] bg-white lg:overflow-hidden ${
        menuOpen ? 'relative z-30' : ''
      }`}
    >
      <div className="flex flex-col gap-[9px] p-[14px] lg:hidden">
        <div className="flex items-center gap-1.5">
          <Link to={href} className="min-w-0 flex-1" aria-label={openLabel}>
            <MonthIdentity label={month.label} status={status} />
          </Link>
          {justAdded ? null : (
            <MobileActions
              href={href}
              actionsLabel={actionsLabel}
              open={menuOpen}
              onOpenChange={onMenuOpenChange}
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

      <div className="hidden min-h-16 items-center lg:flex">
        <div className="flex min-w-0 flex-1 items-center gap-3 px-[14px] py-3">
          <MonthIdentity label={month.label} status={status} />
          <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-5 text-[#202a20]">
            {stats.income}
          </p>
          <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-5 text-[#202a20]">
            {stats.expense}
          </p>
          <p
            className={`min-w-0 flex-1 truncate text-[15px] font-bold leading-5 ${stats.leftClass}`}
          >
            {stats.left}
          </p>
          <p className="min-w-0 flex-1 truncate text-[15px] font-bold leading-5 text-[#202a20]">
            {stats.cash}
          </p>
          {justAdded ? (
            <div className="h-8 w-[70px] shrink-0" />
          ) : (
            <Link
              to={href}
              aria-label={openLabel}
              className="inline-flex h-8 w-[70px] shrink-0 items-center justify-center rounded-lg bg-[#e9f1db] px-[11px] text-[12px] font-semibold leading-4 text-[#233b2b]"
            >
              {t('home.monthRow.open')}
            </Link>
          )}
        </div>

        <div className="flex h-16 w-[90px] shrink-0 items-center justify-center bg-[#f8f9f4]">
          {justAdded ? null : (
            <button
              type="button"
              onClick={handleDelete}
              aria-label={deleteLabel}
              className="inline-flex h-11 w-[67px] items-center justify-center rounded-lg border border-[#e9d5d0] bg-[#fdf5f3] px-[11px] text-[12px] font-semibold leading-4 text-[#923b33]"
            >
              {t('home.monthRow.delete')}
            </button>
          )}
        </div>
      </div>
    </li>
  )
}
