import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react'

const GAP = 6
/** Keeps the menu clear of the form's top bar and bottom edge. */
const TOP = 72
const BOTTOM = 14

/**
 * A menu under a form row. The menu is positioned against the nearest
 * positioned ancestor, so it can hang over the scrolling part of the form.
 * Items marked `data-option` take arrow keys, in lists and in grids.
 */
export function usePickerMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const menu = menuRef.current
    const frame = menu?.offsetParent
    if (!open || !menu || !frame) return
    function place() {
      if (!menu || !frame || !buttonRef.current) return
      const below =
        buttonRef.current.getBoundingClientRect().bottom -
        frame.getBoundingClientRect().top +
        GAP
      const lowest = frame.clientHeight - menu.offsetHeight - BOTTOM
      menu.style.top = `${Math.max(TOP, Math.min(below, lowest))}px`
    }
    place()
    const resized = new ResizeObserver(place)
    resized.observe(frame)
    resized.observe(menu)
    frame.addEventListener('scroll', place, true)
    return () => {
      resized.disconnect()
      frame.removeEventListener('scroll', place, true)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    // A search field would raise the phone keyboard over the choices.
    const search = window.matchMedia('(pointer: fine)').matches
      ? menu?.querySelector<HTMLElement>('input')
      : null
    const chosen = menu?.querySelector<HTMLElement>(
      '[data-option][aria-pressed="true"]',
    )
    chosen?.scrollIntoView?.({ block: 'nearest' })
    ;(search ?? chosen ?? menu)?.focus({ preventScroll: true })

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  function close() {
    setOpen(false)
    buttonRef.current?.focus({ preventScroll: true })
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!open) return
    if (event.key === 'Escape') {
      // Only the menu closes, not the panel behind it.
      event.stopPropagation()
      close()
      return
    }
    const options = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[data-option]'),
    )
    const target = event.target as HTMLElement
    const typing = target instanceof HTMLInputElement
    if (typing && event.key === 'Enter') {
      event.preventDefault()
      options[0]?.click()
      return
    }
    const index = options.indexOf(target)
    if (!typing && index < 0) return
    const rows = new Map<number, number>()
    for (const option of options) {
      rows.set(option.offsetTop, (rows.get(option.offsetTop) ?? 0) + 1)
    }
    const columns = Math.max(1, ...rows.values())
    const step = {
      ArrowDown: typing ? 1 : columns,
      ArrowUp: typing ? 0 : -columns,
      ArrowRight: typing ? 0 : 1,
      ArrowLeft: typing ? 0 : -1,
    }[event.key]
    if (!step) return
    event.preventDefault()
    options[index + step]?.focus()
  }

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget
    if (next && !event.currentTarget.contains(next)) setOpen(false)
  }

  return {
    open,
    toggle: () => setOpen((current) => !current),
    close,
    rootRef,
    buttonRef,
    menuRef,
    onKeyDown,
    onBlur,
  }
}
