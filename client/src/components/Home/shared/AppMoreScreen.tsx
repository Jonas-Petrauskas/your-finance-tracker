import { UserButton } from '@clerk/react'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { SidebarNavKey } from './AppSidebar'
import { sidebarItems } from './sidebarNav'

type Props = {
  open: boolean
  activeKey: SidebarNavKey
  focusYear: number | null
  focusMonth: number | null
  onClose: () => void
}

export function AppMoreScreen({
  open,
  activeKey,
  focusYear,
  focusMonth,
  onClose,
}: Props) {
  const { t } = useTranslation()
  const items = sidebarItems(focusYear, focusMonth)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCloseRef.current()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[var(--paper)] lg:hidden">
      <header className="flex items-center justify-between border-b border-[var(--line)] px-5 py-[15px]">
        <h1 className="display text-[22px] font-bold text-[var(--ink)]">
          {t('home.more.title')}
        </h1>
        <button
          type="button"
          onClick={onClose}
          className="rounded-[12px] border border-[var(--line)] px-3 py-2 text-[13px] font-semibold text-[var(--ink)]"
        >
          {t('home.more.close')}
        </button>
      </header>
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-5" aria-label={t('home.more.title')}>
        {items.map((item) => {
          const label =
            item.key === 'months' ? t('home.nav.home') : t(`home.sidebar.${item.key}`)
          const active = item.key === activeKey
          const className = `rounded-[12px] px-3 py-3 text-[16px] ${
            active
              ? 'bg-[var(--panel-raised)] font-bold text-[var(--brand)]'
              : 'font-medium text-[var(--ink)]'
          } ${item.to == null ? 'opacity-40' : ''}`

          if (item.to == null) {
            return (
              <span key={item.key} className={className} aria-disabled>
                {label}
              </span>
            )
          }

          return (
            <Link key={item.key} to={item.to} className={className} onClick={onClose}>
              {label}
            </Link>
          )
        })}
      </nav>
      <div className="flex items-center gap-3 border-t border-[var(--line)] px-5 py-4 pb-[calc(16px+env(safe-area-inset-bottom,0px))]">
        <UserButton />
        <p className="text-[15px] font-medium text-[var(--ink)]">
          {t('home.sidebar.account')}
        </p>
      </div>
    </div>
  )
}
