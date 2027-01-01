import { UserButton } from '@clerk/react'
import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useMoreHints } from '../../../hooks/useMoreHints'
import { ChevronIcon, CloseIcon } from '../../ui/icons'
import { SidePanel } from '../../ui/SidePanel'
import type { SidebarNavKey } from './AppSidebar'
import {
  BudgetsNavIcon,
  GoalsNavIcon,
  SettingsNavIcon,
  WealthNavIcon,
} from './navIcons'
import { sidebarItems } from './sidebarNav'

type Props = {
  open: boolean
  activeKey: SidebarNavKey
  focusYear: number | null
  focusMonth: number | null
  onClose: () => void
}

/** Pages that are not in the phone bar. */
const PAGES = [
  { key: 'budgets', Icon: BudgetsNavIcon, color: '#e6b366' },
  { key: 'wealth', Icon: WealthNavIcon, color: '#7fcfa3' },
  { key: 'goals', Icon: GoalsNavIcon, color: '#b9a0f2' },
  { key: 'settings', Icon: SettingsNavIcon, color: '#b4bfca' },
] as const

/** Smart: the phone sheet behind More, with a live line for each page. */
export function AppMoreScreen({
  open,
  activeKey,
  focusYear,
  focusMonth,
  onClose,
}: Props) {
  const { t } = useTranslation()
  const hints = useMoreHints(open, focusYear, focusMonth)
  const items = sidebarItems(focusYear, focusMonth)

  function hintText(key: (typeof PAGES)[number]['key']) {
    if (key === 'settings') return t('home.more.settings')
    const hint = hints?.[key]
    return hint ? t(`home.more.${hint.key}`, hint.values) : null
  }

  return (
    <SidePanel open={open} fit label={t('home.more.title')} onClose={onClose}>
      <div className="more-sheet">
        <div className="more-sheet-head" data-panel-drag>
          <h2 className="display">{t('home.more.title')}</h2>
          <button
            type="button"
            className="add-form-close"
            aria-label={t('common.close')}
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>
        <div className="more-sheet-body">
          <nav className="more-card" aria-label={t('home.more.title')}>
            {PAGES.map(({ key, Icon, color }) => {
              const to = items.find((item) => item.key === key)?.to
              const content = (
                <>
                  <span
                    className="category-icon"
                    style={{ '--category': color } as CSSProperties}
                  >
                    <Icon />
                  </span>
                  <span className="more-row-text">
                    <b>{t(`home.sidebar.${key}`)}</b>
                    <small>{hintText(key)}</small>
                  </span>
                  <ChevronIcon className="more-row-chevron" />
                </>
              )
              return to ? (
                <Link
                  key={key}
                  to={to}
                  className="more-row"
                  aria-current={key === activeKey ? 'page' : undefined}
                  onClick={onClose}
                >
                  {content}
                </Link>
              ) : (
                <span key={key} className="more-row is-disabled" aria-disabled>
                  {content}
                </span>
              )
            })}
          </nav>
          {/* The avatar's button is stretched over the row in index.css. */}
          <div className="more-card more-account">
            <div className="more-row">
              <UserButton
                appearance={{
                  elements: { avatarBox: { width: 42, height: 42 } },
                }}
              />
              <span className="more-row-text">
                <b>{t('home.sidebar.account')}</b>
              </span>
              <ChevronIcon className="more-row-chevron" />
            </div>
          </div>
        </div>
      </div>
    </SidePanel>
  )
}
