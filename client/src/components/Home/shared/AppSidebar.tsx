import { UserButton } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useSidebarCollapsed } from '../../../hooks/useSidebarCollapsed'
import { BrandMark } from './BrandMark'
import {
  BudgetsNavIcon,
  CollapseNavIcon,
  ExpandNavIcon,
  GoalsNavIcon,
  HomeNavIcon,
  OverviewNavIcon,
  ScheduledNavIcon,
  SettingsNavIcon,
  TransactionsNavIcon,
  WealthNavIcon,
} from './navIcons'
import { sidebarItems } from './sidebarNav'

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
}

const NAV_ICONS = {
  months: HomeNavIcon,
  overview: OverviewNavIcon,
  scheduled: ScheduledNavIcon,
  transactions: TransactionsNavIcon,
  budgets: BudgetsNavIcon,
  wealth: WealthNavIcon,
  goals: GoalsNavIcon,
  settings: SettingsNavIcon,
} as const

export function AppSidebar({
  focusLabel,
  focusYear,
  focusMonth,
  activeKey = 'months',
}: Props) {
  const { t } = useTranslation()
  const { collapsed, toggleCollapsed } = useSidebarCollapsed()
  const items = sidebarItems(focusYear, focusMonth)

  return (
    <aside
      className={`hidden shrink-0 flex-col border-r border-[var(--line)] bg-[var(--panel)] py-7 md:sticky md:top-0 md:flex md:h-svh md:self-start ${
        collapsed ? 'w-[76px] px-2' : 'w-[240px] px-[18px]'
      }`}
    >
      <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between gap-2'}`}>
        <BrandMark showLabel={!collapsed} to="/months" />
        {collapsed ? null : (
          <button
            type="button"
            onClick={toggleCollapsed}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[10px] text-[var(--muted)]"
            aria-label={t('home.sidebar.collapse')}
            aria-expanded="true"
          >
            <CollapseNavIcon />
          </button>
        )}
      </div>

      {collapsed ? (
        <button
          type="button"
          onClick={toggleCollapsed}
          className="mt-3 inline-flex min-h-11 min-w-11 items-center justify-center self-center rounded-[10px] text-[var(--muted)]"
          aria-label={t('home.sidebar.expand')}
          aria-expanded="false"
        >
          <ExpandNavIcon />
        </button>
      ) : null}

      <nav
        className="mt-[18px] flex flex-col gap-0.5"
        aria-label={t('home.sidebar.navAria')}
      >
        {items.map((item) => {
          const label =
            item.key === 'months' ? t('home.nav.home') : t(`home.sidebar.${item.key}`)
          const Icon = NAV_ICONS[item.key]
          const active = item.key === activeKey
          const className = `flex min-h-11 w-full items-center rounded-[12px] text-left text-[14px] leading-[19px] ${
            collapsed ? 'justify-center px-0 py-[11px]' : 'gap-2.5 px-3 py-[11px]'
          } ${
            active
              ? 'bg-[var(--panel-raised)] font-bold text-[var(--brand)]'
              : 'font-medium text-[var(--ink)]'
          } ${item.to == null ? 'cursor-not-allowed opacity-40' : ''}`

          const content = (
            <>
              <Icon />
              {collapsed ? <span className="sr-only">{label}</span> : label}
            </>
          )

          if (item.to == null) {
            return (
              <span key={item.key} className={className} aria-disabled title={label}>
                {content}
              </span>
            )
          }

          return (
            <Link
              key={item.key}
              to={item.to}
              className={className}
              title={label}
              aria-current={active ? 'page' : undefined}
            >
              {content}
            </Link>
          )
        })}
      </nav>

      <div className={`mt-auto flex flex-col gap-3 ${collapsed ? 'items-center' : ''}`}>
        {collapsed ? null : (
          <p className="text-[13px] font-medium text-[var(--muted)]">
            {focusLabel ?? t('home.sidebar.noMonth')}
          </p>
        )}
        <div className={collapsed ? 'flex justify-center' : 'flex items-center gap-2'}>
          <span className="inline-flex size-11 items-center justify-center">
            <UserButton
              appearance={{
                elements: { avatarBox: { width: 44, height: 44 } },
              }}
            />
          </span>
          {collapsed ? null : (
            <p className="text-[13px] font-medium text-[var(--ink)]">
              {t('home.sidebar.account')}
            </p>
          )}
        </div>
      </div>
    </aside>
  )
}
