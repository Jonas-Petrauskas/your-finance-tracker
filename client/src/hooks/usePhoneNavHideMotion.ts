import { useLayoutEffect, type RefObject } from 'react'

const HIDE_EASE = 'cubic-bezier(0.25, 0.8, 0.25, 1)'
const HIDE_MS = 500

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function hiddenOffset(el: HTMLElement) {
  return el.offsetHeight + 16
}

function readY(el: HTMLElement) {
  const transform = getComputedStyle(el).transform
  if (transform === 'none') return 0
  return new DOMMatrixReadOnly(transform).m42
}

function placeNav(el: HTMLElement, y: number) {
  el.style.transform = `translateY(${y}px)`
}

export function usePhoneNavHideMotion(
  navRef: RefObject<HTMLElement | null>,
  hidden: boolean,
) {
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const to = hidden ? hiddenOffset(nav) : 0
    const from = readY(nav)
    nav.getAnimations().forEach((animation) => animation.cancel())

    if (prefersReducedMotion() || Math.abs(from - to) < 0.5) {
      placeNav(nav, to)
      return
    }

    placeNav(nav, to)
    const animation = nav.animate(
      [{ transform: `translateY(${from}px)` }, { transform: `translateY(${to}px)` }],
      { duration: HIDE_MS, easing: HIDE_EASE },
    )
    const now = document.timeline.currentTime
    if (typeof now === 'number') {
      animation.startTime = now
    }
  }, [hidden, navRef])
}
