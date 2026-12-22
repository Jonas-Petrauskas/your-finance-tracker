import { useLayoutEffect, useRef, type RefObject } from 'react'
import type { SidebarPillBox } from './useSidebarNavPill'

const PILL_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function readPillY(el: HTMLElement) {
  const transform = getComputedStyle(el).transform
  if (transform === 'none') return 0
  return new DOMMatrixReadOnly(transform).m42
}

function placePill(el: HTMLElement, top: number, height: number) {
  el.style.transform = `translateY(${top}px)`
  el.style.height = `${height}px`
}

export function useSidebarPillMotion(
  box: SidebarPillBox,
): RefObject<HTMLSpanElement | null> {
  const pillRef = useRef<HTMLSpanElement>(null)
  const placedRef = useRef(false)

  useLayoutEffect(() => {
    const el = pillRef.current
    if (!el) return

    const top = box.ready ? box.top : 0
    const height = box.ready ? box.height || 44 : 44
    const fromY = readPillY(el)
    const fromH = el.getBoundingClientRect().height
    el.getAnimations().forEach((animation) => animation.cancel())

    const reduce = prefersReducedMotion()
    const same =
      Math.abs(fromY - top) < 0.5 && Math.abs(fromH - height) < 0.5
    if (!box.ready || reduce || same || !placedRef.current) {
      placePill(el, top, height)
      placedRef.current = box.ready
      return
    }

    placePill(el, top, height)
    const animation = el.animate(
      [
        { transform: `translateY(${fromY}px)`, height: `${fromH}px` },
        { transform: `translateY(${top}px)`, height: `${height}px` },
      ],
      { duration: box.durationMs, easing: PILL_EASE },
    )
    const now = document.timeline.currentTime
    if (typeof now === 'number') {
      animation.startTime = now
    }
  }, [box.durationMs, box.height, box.ready, box.top])

  return pillRef
}
