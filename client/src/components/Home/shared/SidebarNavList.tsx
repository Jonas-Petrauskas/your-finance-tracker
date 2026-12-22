import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useSidebarNavPill } from '../../../hooks/useSidebarNavPill'
import { useSidebarPillMotion } from '../../../hooks/useSidebarPillMotion'
import type { SidebarNavKey } from './AppSidebar'
import {
  BudgetsNavIcon,
  GoalsNavIcon,
  HomeNavIcon,
  OverviewNavIcon,
  ScheduledNavIcon,
  SettingsNavIcon,
  TransactionsNavIcon,
  WealthNavIcon,
} from './navIcons'
import { sidebarItems } from './sidebarNav'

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

type Props = {
  activeKey: SidebarNavKey
  collapsed: boolean
  focusYear: number | null
  focusMonth: number | null
}

export function SidebarNavList({
  activeKey,
  collapsed,
  focusYear,
  focusMonth,
}: Props) {
  const { t } = useTranslation()
  const navRef = useRef<HTMLElement>(null)
  const pill = useSidebarNavPill(navRef, activeKey, collapsed)
  const pillRef = useSidebarPillMotion(pill)
  const items = sidebarItems(focusYear, focusMonth)

  return (
    <nav
      ref={navRef}
      className="sidebar-nav"
      data-collapsed={collapsed ? 'true' : 'false'}
      data-pill-ready={pill.ready ? 'true' : 'false'}
      aria-label={t('home.sidebar.navAria')}
    >
      <span ref={pillRef} className="sidebar-nav-pill" aria-hidden="true" />
      {items.map((item) => {
        const label =
          item.key === 'months' ? t('home.nav.home') : t(`home.sidebar.${item.key}`)
        const Icon = NAV_ICONS[item.key]
        const active = item.key === activeKey
        const className = [
          'sidebar-nav-item',
          collapsed ? 'is-collapsed' : 'is-expanded',
          active ? 'is-active' : '',
          item.to == null ? 'is-disabled' : '',
        ]
          .filter(Boolean)
          .join(' ')

        const content = (
          <span className="sidebar-nav-item-body">
            <Icon />
            {collapsed ? <span className="sr-only">{label}</span> : label}
          </span>
        )

        if (item.to == null) {
          return (
            <span
              key={item.key}
              className={className}
              data-sidebar-active={active ? 'true' : undefined}
              aria-disabled
              title={label}
            >
              {content}
            </span>
          )
        }

        return (
          <Link
            key={item.key}
            to={item.to}
            className={className}
            data-sidebar-active={active ? 'true' : undefined}
            title={label}
            aria-current={active ? 'page' : undefined}
          >
            {content}
          </Link>
        )
      })}
    </nav>
  )
}
