import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { monthTabPath } from '../../../lib/homePulse'
import { BrandMark } from './BrandMark'

export type SidebarNavKey =
  | 'months'
  | 'overview'
  | 'scheduled'
  | 'transactions'
  | 'budgets'
  | 'wealth'
  | 'goals'
  | 'settings'

type Props = {
  focusLabel: string | null
  focusYear: number | null
  focusMonth: number | null
  activeKey?: SidebarNavKey
  footerNote?: string
}

function sidebarItems(
  focusYear: number | null,
  focusMonth: number | null,
): Array<{ key: SidebarNavKey; to: string | null }> {
  const hasFocus = focusYear != null && focusMonth != null
  return [
    { key: 'months', to: '/months' },
    {
      key: 'overview',
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'overview') : null,
    },
    {
      key: 'scheduled',
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'scheduled') : null,
    },
    {
      key: 'transactions',
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'transactions') : null,
    },
    {
      key: 'budgets',
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'budgets') : null,
    },
    {
      key: 'wealth',
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'wealth') : null,
    },
    {
      key: 'goals',
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'goals') : null,
    },
    { key: 'settings', to: '/settings' },
  ]
}

export function AppSidebar({
  focusLabel,
  focusYear,
  focusMonth,
  activeKey = 'months',
  footerNote,
}: Props) {
  const { t } = useTranslation()
  const items = sidebarItems(focusYear, focusMonth)
  const note = footerNote ?? t('home.sidebar.personalBudget')

  return (
    <aside className="hidden w-[232px] shrink-0 flex-col gap-[18px] self-stretch border-r border-[var(--line)] bg-[var(--panel)] px-[18px] py-7 lg:flex">
      <BrandMark />

      <nav className="flex flex-col gap-0.5" aria-label={t('home.sidebar.navAria')}>
        {items.map((item) => {
          const label = t(`home.sidebar.${item.key}`)
          const active = item.key === activeKey
          const className = `flex w-full items-center rounded-[12px] px-3 py-[11px] text-left text-[14px] leading-[19px] ${
            active
              ? 'bg-[var(--panel-raised)] font-bold text-[var(--brand)]'
              : 'font-medium text-[var(--ink)]'
          } ${item.to == null ? 'cursor-not-allowed opacity-40' : ''}`

          if (item.to == null) {
            return (
              <span key={item.key} className={className} aria-disabled>
                {label}
              </span>
            )
          }

          return (
            <Link key={item.key} to={item.to} className={className}>
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-1">
        <p className="text-[13px] font-medium text-[var(--muted)]">
          {focusLabel ?? t('home.sidebar.noMonth')}
        </p>
        <p className="whitespace-pre-line text-[13px] leading-[18px] text-[var(--muted)]">
          {note}
        </p>
      </div>
    </aside>
  )
}
