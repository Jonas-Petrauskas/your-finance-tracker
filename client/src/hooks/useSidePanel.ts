import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { PHONE_MQ } from '../lib/breakpoints'
import { useDialogDismiss } from './useDialogDismiss'

/** Matches the slide-out time of .side-panel in index.css. */
const EXIT_MS = 300
/** A drag past this share of the height closes the sheet. */
const CLOSE_SHARE = 0.25
/** A quicker flick, in px per ms, closes it from any distance. */
const FLICK = 0.4
const FOCUSABLE =
  'button:not(:disabled), input:not(:disabled), textarea, a[href], [tabindex="0"]'

/**
 * Behavior of a panel that slides in: stays mounted while it slides out, takes
 * and returns focus, keeps Tab inside, sits above the phone keyboard, and on
 * phone closes when its `data-panel-drag` area is pulled down.
 */
export function useSidePanel(open: boolean, onClose: () => void) {
  const panelRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ y: number; at: number; distance: number } | null>(null)
  const [mounted, setMounted] = useState(open)
  if (open && !mounted) setMounted(true)
  useDialogDismiss(open, onClose)

  useEffect(() => {
    if (open) return
    const timer = window.setTimeout(() => setMounted(false), EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!open) return
    const before = document.activeElement as HTMLElement | null
    const panel = panelRef.current
    const first = panel?.querySelector<HTMLElement>('[data-autofocus]') ?? panel
    first?.focus({ preventScroll: true })
    return () => before?.focus?.({ preventScroll: true })
  }, [open])

  useEffect(() => {
    const viewport = window.visualViewport
    if (!open || !viewport) return
    function fit() {
      if (!viewport) return
      // Pinch zoom also shrinks the viewport; only a keyboard should lift it.
      const covered =
        viewport.scale > 1.01
          ? 0
          : window.innerHeight - viewport.height - viewport.offsetTop
      panelRef.current?.style.setProperty(
        '--keyboard',
        `${Math.max(0, Math.round(covered))}px`,
      )
    }
    fit()
    viewport.addEventListener('resize', fit)
    viewport.addEventListener('scroll', fit)
    return () => {
      viewport.removeEventListener('resize', fit)
      viewport.removeEventListener('scroll', fit)
    }
  }, [open])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const panel = panelRef.current
    // Dialogs opened from the panel are React children but sit outside it.
    if (event.key !== 'Tab' || !panel?.contains(event.target as Node)) return
    const items = panel.querySelectorAll<HTMLElement>(FOCUSABLE)
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (event.shiftKey && (active === first || active === panel)) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement
    if (
      !target.closest('[data-panel-drag]') ||
      target.closest('button') ||
      !window.matchMedia(PHONE_MQ).matches
    ) {
      return
    }
    drag.current = { y: event.clientY, at: event.timeStamp, distance: 0 }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.style.transition = 'none'
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    drag.current.distance = Math.max(0, event.clientY - drag.current.y)
    event.currentTarget.style.transform = `translateY(${drag.current.distance}px)`
  }

  function endDrag(event: PointerEvent<HTMLDivElement>, cancelled: boolean) {
    const ended = drag.current
    if (!ended) return
    drag.current = null
    const panel = event.currentTarget
    panel.style.transition = ''
    panel.style.transform = ''
    const speed = ended.distance / Math.max(1, event.timeStamp - ended.at)
    const far = ended.distance > panel.offsetHeight * CLOSE_SHARE
    const flicked = ended.distance > 24 && speed > FLICK
    if (!cancelled && (far || flicked)) onClose()
  }

  return {
    mounted: open || mounted,
    panelRef,
    panelHandlers: {
      onKeyDown,
      onPointerDown,
      onPointerMove,
      onPointerUp: (event: PointerEvent<HTMLDivElement>) => endDrag(event, false),
      onPointerCancel: (event: PointerEvent<HTMLDivElement>) =>
        endDrag(event, true),
    },
  }
}
