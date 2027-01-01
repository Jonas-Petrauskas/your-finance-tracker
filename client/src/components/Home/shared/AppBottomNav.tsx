import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { usePhoneNavHideMotion } from '../../../hooks/usePhoneNavHideMotion'
import { usePhoneNavPill } from '../../../hooks/usePhoneNavPill'
import { AddButton } from '../../ui/AddButton'
import type { SidebarNavKey } from './AppSidebar'
import {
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
  hidden: boolean
  onAdd?: () => void
  onMore: () => void
}

const NAV_ICONS = {
  months: HomeNavIcon,
  scheduled: ScheduledNavIcon,
  transactions: TransactionsNavIcon,
} as const

export function AppBottomNav({
  activeKey,
  focusYear,
  focusMonth,
  moreOpen,
  hidden,
  onAdd,
  onMore,
}: Props) {
  const { t } = useTranslation()
  const items = sidebarItems(focusYear, focusMonth)
  const current = moreOpen ? 'more' : phoneNavActive(activeKey)
  const navRef = useRef<HTMLElement>(null)
  const capsuleRef = useRef<HTMLDivElement>(null)
  const pillRef = usePhoneNavPill(capsuleRef, current)
  usePhoneNavHideMotion(navRef, hidden)

  return (
    <>
      <nav
        ref={navRef}
        className={`phone-nav md:hidden${hidden ? ' is-hidden' : ''}`}
        aria-label={t('home.nav.aria')}
      >
        <div ref={capsuleRef} className="phone-nav-capsule">
          <span ref={pillRef} className="phone-nav-pill" aria-hidden="true" />
          {PHONE_NAV_KEYS.map((key) => {
            const item = items.find((entry) => entry.key === key)
            const Icon = NAV_ICONS[key]
            const selected = current === key
            const label =
              key === 'months'
                ? t('home.nav.home')
                : key === 'scheduled'
                  ? t('home.nav.scheduled')
                  : t(`home.sidebar.${key}`)
            const className = [
              'phone-nav-item',
              selected ? 'is-selected' : '',
              item?.to == null ? 'is-disabled' : '',
              key === 'scheduled' ? 'is-before-add' : '',
            ]
              .filter(Boolean)
              .join(' ')
            const content = (
              <>
                <Icon className="phone-nav-icon" />
                <span className="phone-nav-label">{label}</span>
              </>
            )

            if (item?.to == null) {
              return (
                <span key={key} className={className} aria-disabled>
                  {content}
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
                {content}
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
            className={`phone-nav-item${current === 'more' ? ' is-selected' : ''}`}
          >
            <MoreNavIcon className="phone-nav-icon" />
            <span className="phone-nav-label">{t('home.nav.more')}</span>
          </button>
        </div>
      </nav>
      <AddButton
        label={t('home.addTransaction')}
        onClick={onAdd}
        iconOnly
        className="phone-add"
      />
    </>
  )
}
