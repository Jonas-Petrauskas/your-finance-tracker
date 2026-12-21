import { UserButton } from '@clerk/react'
import { useEffect, useId, useRef } from 'react'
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

function focusableIn(root: HTMLElement) {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute('disabled') && el.tabIndex >= 0)
}

export function AppMoreScreen({
  open,
  activeKey,
  focusYear,
  focusMonth,
  onClose,
}: Props) {
  const { t } = useTranslation()
  const titleId = useId()
  const items = sidebarItems(focusYear, focusMonth)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || panelRef.current == null) return
      const focusable = focusableIn(panelRef.current)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
        return
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [open])

  if (!open) return null

  return (
    <div
      ref={panelRef}
      id="app-more-screen"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex flex-col bg-[var(--paper)] md:hidden"
    >
      <header className="flex items-center justify-between border-b border-[var(--line)] px-5 py-[15px]">
        <h1
          id={titleId}
          className="display text-[22px] font-bold text-[var(--ink)]"
        >
          {t('home.more.title')}
        </h1>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[12px] border border-[var(--line)] px-3 py-2 text-[13px] font-semibold text-[var(--ink)]"
        >
          {t('home.more.close')}
        </button>
      </header>
      <nav
        className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-5"
        aria-label={t('home.more.title')}
      >
        {items.map((item) => {
          const label =
            item.key === 'months' ? t('home.nav.home') : t(`home.sidebar.${item.key}`)
          const active = item.key === activeKey
          const className = `flex min-h-11 items-center rounded-[12px] px-3 py-3 text-[16px] ${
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
            <Link
              key={item.key}
              to={item.to}
              className={className}
              aria-current={active ? 'page' : undefined}
              onClick={onClose}
            >
              {label}
            </Link>
          )
        })}
      </nav>
      <div className="flex min-h-11 items-center gap-3 border-t border-[var(--line)] px-5 py-4 pb-[calc(16px+env(safe-area-inset-bottom,0px))]">
        <span className="inline-flex size-11 items-center justify-center">
          <UserButton
            appearance={{
              elements: { avatarBox: { width: 44, height: 44 } },
            }}
          />
        </span>
        <p className="text-[15px] font-medium text-[var(--ink)]">
          {t('home.sidebar.account')}
        </p>
      </div>
    </div>
  )
}
