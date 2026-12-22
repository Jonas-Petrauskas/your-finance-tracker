import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const ITEM_COUNT = 5

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  media.addEventListener('change', onStoreChange)
  return () => media.removeEventListener('change', onStoreChange)
}

export function useLandingScrollStory() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false,
  )

  useEffect(() => {
    if (reduced) return

    const section = sectionRef.current
    if (!section) return

    function update() {
      const node = sectionRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const travel = node.offsetHeight - window.innerHeight
      if (travel <= 0) {
        setActiveIndex(0)
        return
      }
      const progressed = Math.min(Math.max(-rect.top, 0), travel)
      const next = Math.min(
        ITEM_COUNT - 1,
        Math.floor((progressed / travel) * ITEM_COUNT),
      )
      setActiveIndex(next)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [reduced])

  return { sectionRef, activeIndex, reduced }
}
