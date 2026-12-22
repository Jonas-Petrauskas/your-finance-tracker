import { UserButton } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { useSidebarCollapsed } from '../../../hooks/useSidebarCollapsed'
import { BrandMark } from './BrandMark'
import { SidebarNavList } from './SidebarNavList'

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

export function AppSidebar({
  focusYear,
  focusMonth,
  activeKey = 'months',
}: Props) {
  const { t } = useTranslation()
  const { collapsed, toggleCollapsed } = useSidebarCollapsed()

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
            className="sidebar-collapse"
            aria-label={t('home.sidebar.collapse')}
            aria-expanded="true"
          >
            <svg viewBox="0 0 20 20" fill="none" className="sidebar-collapse-icon" aria-hidden="true">
              <rect x="3.2" y="3.6" width="13.6" height="12.8" rx="2.2" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8.2 3.6v12.8" stroke="currentColor" strokeWidth="1.4" />
              <path d="M12.4 7.4 10.2 10l2.2 2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>

      {collapsed ? (
        <button
          type="button"
          onClick={toggleCollapsed}
          className="sidebar-expand"
          aria-label={t('home.sidebar.expand')}
          aria-expanded="false"
        >
          <svg viewBox="0 0 20 20" fill="none" className="sidebar-expand-icon" aria-hidden="true">
            <rect x="3.2" y="3.6" width="13.6" height="12.8" rx="2.2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M8.2 3.6v12.8" stroke="currentColor" strokeWidth="1.4" />
            <path d="M10.4 7.4 12.6 10l-2.2 2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : null}

      <SidebarNavList
        activeKey={activeKey}
        collapsed={collapsed}
        focusYear={focusYear}
        focusMonth={focusMonth}
      />

      <div className={`sidebar-account${collapsed ? ' is-collapsed' : ''}`}>
        <span className="sidebar-account-body">
          <span className="inline-flex size-11 items-center justify-center">
            <UserButton
              appearance={{
                elements: { avatarBox: { width: 44, height: 44 } },
              }}
            />
          </span>
          {collapsed ? null : (
            <p className="sidebar-account-label">{t('home.sidebar.account')}</p>
          )}
        </span>
      </div>
    </aside>
  )
}
