import { monthTabPath } from '../../../lib/homePulse'
import { resolveMonthTab } from '../../../lib/monthTab'
import type { SidebarNavKey } from './AppSidebar'

export function sidebarKeyFromLocation(
  pathname: string,
  search: string,
): SidebarNavKey {
  if (pathname === '/settings' || pathname.startsWith('/settings/')) {
    return 'settings'
  }
  if (/^\/months\/\d+\/\d+\/?$/.test(pathname)) {
    return resolveMonthTab(new URLSearchParams(search).get('tab'))
  }
  return 'months'
}

export function sidebarItems(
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

const PHONE_NAV_KEYS = [
  'months',
  'scheduled',
  'transactions',
  'budgets',
] as const

/** On Home the add button takes the middle, so Budgets is reached through More. */
export function phoneNavKeys(centerAdd: boolean) {
  return centerAdd
    ? PHONE_NAV_KEYS.filter((key) => key !== 'budgets')
    : PHONE_NAV_KEYS
}

export function phoneNavActive(
  activeKey: SidebarNavKey,
): (typeof PHONE_NAV_KEYS)[number] | 'more' {
  if (
    activeKey === 'months' ||
    activeKey === 'scheduled' ||
    activeKey === 'transactions' ||
    activeKey === 'budgets'
  ) {
    return activeKey
  }
  return 'more'
}
