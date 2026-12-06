import { useEffect, useId, useRef, useState } from 'react'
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

export function ActionsMenu({ label, items, onOpenChange }: Props) {
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const onOpenChangeRef = useRef(onOpenChange)
  onOpenChangeRef.current = onOpenChange
  const [open, setOpen] = useState(false)

  function updateOpen(next: boolean) {
    setOpen(next)
    onOpenChangeRef.current?.(next)
    if (next) {
      window.dispatchEvent(
        new CustomEvent(OPEN_EVENT, { detail: menuId }),
      )
    }
  }

  useEffect(() => {
    function onOtherOpen(event: Event) {
      const otherId = (event as CustomEvent<string>).detail
      if (otherId === menuId) return
      setOpen(false)
      onOpenChangeRef.current?.(false)
    }

    window.addEventListener(OPEN_EVENT, onOtherOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOtherOpen)
  }, [menuId])

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node | null
      if (target && rootRef.current?.contains(target)) return
      setOpen(false)
      onOpenChangeRef.current?.(false)
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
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
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => updateOpen(!open)}
        className="flex items-center rounded-[7px] bg-[#f0f2e9] p-[7px]"
      >
        <img
          src={iconDots}
          alt=""
          width={17}
          height={17}
          className="size-[17px]"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute top-full right-0 z-30 mt-1 min-w-[140px] overflow-hidden rounded-[10px] border border-[#dbdfd3] bg-white shadow-sm"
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
                    ? 'text-[#d6453a] lg:hover:bg-[#ffe1dc]'
                    : 'text-[#202a20] lg:hover:bg-[#f0f2e9]'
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
        </div>
      ) : null}
    </div>
  )
}
