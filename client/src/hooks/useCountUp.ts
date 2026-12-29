import { useEffect, useState } from 'react'
import { countUpValue } from '../lib/countUp'
import { prefersReducedMotion } from '../lib/motion'

/** Counts from 0 to the target once. Reduced motion starts at the target. */
export function useCountUp(target: number, delayMs: number, durationMs = 1300) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0))

  useEffect(() => {
    if (prefersReducedMotion()) return
    const timing = { delayMs, durationMs }
    const startedAt = performance.now()
    let frame = window.requestAnimationFrame(function tick(now) {
      const elapsed = now - startedAt
      setValue(countUpValue(target, elapsed, timing))
      if (elapsed < delayMs + durationMs) {
        frame = window.requestAnimationFrame(tick)
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [target, delayMs, durationMs])

  return value
}
