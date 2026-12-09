import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import iconDots from '../../assets/home/icon-dots.svg'

const OPEN_EVENT = 'finance:actions-menu-open'

export type ActionsMenuItem = {
  id: string
  label: string
  onSelect: () => void
  tone?: 'default' | 'danger'
}

type Props = {
  label: string
  items: ActionsMenuItem[]
  /** Called whenever open state changes (e.g. parent z-index). */
  onOpenChange?: (open: boolean) => void
}

type MenuPosition = {
  top: number
  left: number
  width: number
}

export function ActionsMenu({ label, items, onOpenChange }: Props) {
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const onOpenChangeRef = useRef(onOpenChange)
  onOpenChangeRef.current = onOpenChange
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<MenuPosition | null>(null)

  function updateOpen(next: boolean) {
    setOpen(next)
    onOpenChangeRef.current?.(next)
    if (next) {
      window.dispatchEvent(
        new CustomEvent(OPEN_EVENT, { detail: menuId }),
      )
    } else {
      setPosition(null)
    }
  }

  useEffect(() => {
    function onOtherOpen(event: Event) {
      const otherId = (event as CustomEvent<string>).detail
      if (otherId === menuId) return
      setOpen(false)
      setPosition(null)
      onOpenChangeRef.current?.(false)
    }

    window.addEventListener(OPEN_EVENT, onOtherOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOtherOpen)
  }, [menuId])

  useLayoutEffect(() => {
    if (!open || !buttonRef.current) {
      setPosition(null)
      return
    }

    function updatePosition() {
      const rect = buttonRef.current?.getBoundingClientRect()
      if (!rect) return
      const menuHeight = menuRef.current?.offsetHeight ?? items.length * 36
      const menuWidth = Math.max(menuRef.current?.offsetWidth ?? 140, 140)
      const gap = 4
      const spaceBelow = window.innerHeight - rect.bottom
      const openUpward =
        spaceBelow < menuHeight + gap + 8 && rect.top > spaceBelow
      const left = Math.min(
        Math.max(8, rect.right - menuWidth),
        window.innerWidth - menuWidth - 8,
      )
      setPosition({
        top: openUpward ? rect.top - menuHeight - gap : rect.bottom + gap,
        left,
        width: menuWidth,
      })
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [open, items.length])

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node | null
      if (
        target &&
        (rootRef.current?.contains(target) || menuRef.current?.contains(target))
      ) {
        return
      }
      setOpen(false)
      setPosition(null)
      onOpenChangeRef.current?.(false)
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      setPosition(null)
      onOpenChangeRef.current?.(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => updateOpen(!open)}
        className="flex items-center rounded-[7px] bg-[var(--brand-soft)] p-[7px] shadow-[inset_0_0_0_1.5px_var(--brand-accent)] transition-colors hover:bg-[var(--warn-soft)]"
      >
        <img
          src={iconDots}
          alt=""
          width={17}
          height={17}
          className="size-[17px]"
        />
      </button>

      {open && position && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={menuRef}
              role="menu"
              style={{
                top: position.top,
                left: position.left,
                width: position.width,
              }}
              className="fixed z-[70] overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--panel)] shadow-sm"
            >
              {items.map((item) => {
                const isDanger = item.tone === 'danger'
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitem"
                    className={`block w-full px-3 py-2 text-left text-sm ${
                      isDanger
                        ? 'text-[var(--expense)] lg:hover:bg-[var(--expense-soft)]'
                        : 'text-[var(--ink)] lg:hover:bg-[var(--bank-soft)]'
                    }`}
                    onClick={() => {
                      updateOpen(false)
                      item.onSelect()
                    }}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
