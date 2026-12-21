import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { SidebarNavKey } from './AppSidebar'
import {
  BudgetsNavIcon,
  HomeNavIcon,
  MoreNavIcon,
  ScheduledNavIcon,
  TransactionsNavIcon,
} from './navIcons'
import { PHONE_NAV_KEYS, phoneNavActive, sidebarItems } from './sidebarNav'

type Props = {
  activeKey: SidebarNavKey
  focusYear: number | null
  focusMonth: number | null
  moreOpen: boolean
  onMore: () => void
}

const NAV_ICONS = {
  months: HomeNavIcon,
  scheduled: ScheduledNavIcon,
  transactions: TransactionsNavIcon,
  budgets: BudgetsNavIcon,
} as const

export function AppBottomNav({
  activeKey,
  focusYear,
  focusMonth,
  moreOpen,
  onMore,
}: Props) {
  const { t } = useTranslation()
  const items = sidebarItems(focusYear, focusMonth)
  const current = moreOpen ? 'more' : phoneNavActive(activeKey)

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--panel)] px-1 pt-1.5 pb-[calc(8px+env(safe-area-inset-bottom,0px))] md:hidden"
      aria-label={t('home.nav.aria')}
    >
      <div className="flex">
        {PHONE_NAV_KEYS.map((key) => {
          const item = items.find((entry) => entry.key === key)
          const Icon = NAV_ICONS[key]
          const selected = current === key
          const label =
            key === 'months' ? t('home.nav.home') : t(`home.sidebar.${key}`)
          const className = `flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 text-center text-[11px] leading-[13px] tracking-tight ${
            selected
              ? 'font-bold text-[var(--brand)]'
              : 'font-medium text-[var(--muted)]'
          } ${item?.to == null ? 'opacity-40' : ''}`

          if (item?.to == null) {
            return (
              <span key={key} className={className} aria-disabled>
                <Icon />
                {label}
              </span>
            )
          }

          return (
            <Link
              key={key}
              to={item.to}
              className={className}
              aria-current={selected ? 'page' : undefined}
            >
              <Icon />
              {label}
            </Link>
          )
        })}
        <button
          type="button"
          id="app-more-button"
          onClick={onMore}
          aria-expanded={moreOpen}
          aria-controls="app-more-screen"
          aria-haspopup="dialog"
          aria-current={current === 'more' && !moreOpen ? 'page' : undefined}
          className={`flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 text-center text-[11px] leading-[13px] tracking-tight ${
            current === 'more'
              ? 'font-bold text-[var(--brand)]'
              : 'font-medium text-[var(--muted)]'
          }`}
        >
          <MoreNavIcon />
          {t('home.nav.more')}
        </button>
      </div>
    </nav>
  )
}
