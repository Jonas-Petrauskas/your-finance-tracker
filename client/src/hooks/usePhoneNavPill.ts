import { useLayoutEffect, useRef, type RefObject } from 'react'

const PILL_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function readPillX(el: HTMLElement) {
  const transform = getComputedStyle(el).transform
  if (transform === 'none') return 0
  return new DOMMatrixReadOnly(transform).m41
}

function travelMs(distance: number) {
  return Math.round(Math.min(400, Math.max(220, 200 + distance * 0.4)))
}

function placePill(el: HTMLElement, left: number, width: number) {
  el.style.width = `${width}px`
  el.style.transform = `translateX(${left}px)`
}

export function usePhoneNavPill(
  capsuleRef: RefObject<HTMLDivElement | null>,
  current: string,
): RefObject<HTMLSpanElement | null> {
  const pillRef = useRef<HTMLSpanElement>(null)
  const placedRef = useRef(false)

  useLayoutEffect(() => {
    const capsule = capsuleRef.current
    const pill = pillRef.current
    if (!capsule || !pill) return

    function move() {
      const node = capsuleRef.current
      const mark = pillRef.current
      if (!node || !mark) return
      const active = node.querySelector<HTMLElement>('.phone-nav-item.is-selected')
      if (!active) return

      const left = active.offsetLeft
      const width = active.offsetWidth
      const fromX = readPillX(mark)
      const fromW = mark.getBoundingClientRect().width
      mark.getAnimations().forEach((animation) => animation.cancel())

      const reduce = prefersReducedMotion()
      const same =
        Math.abs(fromX - left) < 0.5 && Math.abs(fromW - width) < 0.5
      if (reduce || same || !placedRef.current) {
        placePill(mark, left, width)
        placedRef.current = true
        return
      }

      placePill(mark, left, width)
      const animation = mark.animate(
        [
          {
            transform: `translateX(${fromX}px)`,
            width: `${fromW}px`,
          },
          {
            transform: `translateX(${left}px)`,
            width: `${width}px`,
          },
        ],
        {
          duration: travelMs(Math.abs(left - fromX)),
          easing: PILL_EASE,
        },
      )
      const now = document.timeline.currentTime
      if (typeof now === 'number') {
        animation.startTime = now
      }
    }

    move()
    const observer = new ResizeObserver(move)
    observer.observe(capsule)
    return () => observer.disconnect()
  }, [capsuleRef, current])

  return pillRef
}
