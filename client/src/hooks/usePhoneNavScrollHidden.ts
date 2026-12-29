import { useEffect, useState } from 'react'
import { PHONE_MQ } from '../lib/breakpoints'

const TOP_PX = 12
const DOWN_PX = 10
const UP_PX = 6

export function usePhoneNavScrollHidden(
  forceVisible: boolean,
  resetKey: string,
): boolean {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    setHidden(false)
  }, [forceVisible, resetKey])

  useEffect(() => {
    if (forceVisible) return

    const media = window.matchMedia(PHONE_MQ)
    let lastY = window.scrollY
    let travel = 0

    function reveal() {
      travel = 0
      setHidden(false)
    }

    function onScroll() {
      if (!media.matches) {
        lastY = window.scrollY
        reveal()
        return
      }

      const y = window.scrollY
      const delta = y - lastY
      lastY = y

      if (y <= TOP_PX) {
        reveal()
        return
      }
      if (delta === 0) return
      if ((travel > 0 && delta < 0) || (travel < 0 && delta > 0)) {
        travel = 0
      }
      travel += delta
      if (travel >= DOWN_PX) {
        travel = 0
        setHidden(true)
      } else if (travel <= -UP_PX) {
        travel = 0
        setHidden(false)
      }
    }

    function onFocusIn(event: FocusEvent) {
      const target = event.target
      if (target instanceof Element && target.closest('.phone-nav')) {
        reveal()
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('scroll', onScroll, { passive: true, capture: true })
    window.addEventListener('focusin', onFocusIn)
    media.addEventListener('change', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('focusin', onFocusIn)
      media.removeEventListener('change', onScroll)
    }
  }, [forceVisible])

  return forceVisible ? false : hidden
}
