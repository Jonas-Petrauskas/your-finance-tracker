import {
  useEffect,
  useRef,
  type FocusEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { flushSync } from 'react-dom'
import { PHONE_MQ } from '../lib/breakpoints'
import { useBodyScrollLock } from './useBodyScrollLock'

type Options = {
  open: boolean
  onOpen: () => void
  onClose: () => void
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches('input, textarea, select'))
  )
}

/** Focus, keyboard, and outside-click behavior for `SearchBox`. */
export function useSearchBox({ open, onOpen, onClose }: Options) {
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const openButtonRef = useRef<HTMLButtonElement>(null)
  const handlersRef = useRef({ onOpen, onClose })

  useEffect(() => {
    handlersRef.current = { onOpen, onClose }
  }, [onOpen, onClose])

  // On phone the results cover the page.
  useBodyScrollLock(open, PHONE_MQ)

  function openAndFocus() {
    // The phone field is hidden until open, and iOS only shows the keyboard
    // when focus happens inside the tap itself.
    flushSync(() => handlersRef.current.onOpen())
    inputRef.current?.focus()
  }

  function closeAndReturnFocus() {
    flushSync(() => handlersRef.current.onClose())
    if (window.matchMedia(PHONE_MQ).matches) openButtonRef.current?.focus()
    else inputRef.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    function onSlash(event: globalThis.KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return
      }
      if (isTyping(event.target) || document.querySelector('[role="dialog"]')) {
        return
      }
      event.preventDefault()
      openAndFocus()
    }
    document.addEventListener('keydown', onSlash)
    return () => document.removeEventListener('keydown', onSlash)
  }, [])

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        handlersRef.current.onClose()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  function resultLinks() {
    return Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>('.search-row') ?? [],
    )
  }

  function onKeyDown(event: KeyboardEvent) {
    if (!open) return
    if (event.key === 'Escape') {
      event.preventDefault()
      closeAndReturnFocus()
      return
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const links = resultLinks()
    if (links.length === 0) return
    event.preventDefault()
    const index = links.indexOf(document.activeElement as HTMLElement)
    const next = index + (event.key === 'ArrowDown' ? 1 : -1)
    if (next < 0) inputRef.current?.focus()
    else links[Math.min(next, links.length - 1)]?.focus()
  }

  function onBlur(event: FocusEvent) {
    const next = event.relatedTarget
    if (open && next instanceof Node && !rootRef.current?.contains(next)) {
      onClose()
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (inputRef.current?.value.trim()) resultLinks()[0]?.click()
  }

  return {
    rootRef,
    inputRef,
    openButtonRef,
    openAndFocus,
    closeAndReturnFocus,
    onKeyDown,
    onBlur,
    onSubmit,
  }
}
