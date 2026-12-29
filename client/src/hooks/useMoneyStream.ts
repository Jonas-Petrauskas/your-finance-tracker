import { useEffect, useMemo, useRef, useState } from 'react'
import type {
  MoneyStreamHandle,
  MoneyStreamMood,
} from '../components/Home/sections/moneyStreamScene'
import { moneyStreamShape, type StreamFact } from '../lib/moneyStream'
import { REDUCED_MOTION_MQ } from '../lib/motion'

type Options = {
  incomeCents: number
  expenseCents: number
  dimmed: boolean
  active: StreamFact | null
}

function canUseWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

/** Runs the WebGL money stream on a canvas. `failed` asks for the flat drawing. */
export function useMoneyStream({
  incomeCents,
  expenseCents,
  dimmed,
  active,
}: Options) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const handleRef = useRef<MoneyStreamHandle | null>(null)
  const [failed, setFailed] = useState(() => !canUseWebGL())
  const mood = useMemo<MoneyStreamMood>(
    () => ({ shape: moneyStreamShape(incomeCents, expenseCents), dimmed }),
    [dimmed, expenseCents, incomeCents],
  )
  const latestRef = useRef({ mood, active })

  useEffect(() => {
    latestRef.current = { mood, active }
    handleRef.current?.setMood(mood)
    handleRef.current?.setActive(active)
  }, [active, mood])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || failed) return

    let cancelled = false
    let cleanup = () => {}

    async function start(target: HTMLCanvasElement) {
      // Three.js loads on its own so the rest of Home does not wait for it.
      const { createMoneyStreamScene } = await import(
        '../components/Home/sections/moneyStreamScene'
      )
      if (cancelled) return

      const latest = latestRef.current
      const handle = createMoneyStreamScene(target, latest.mood)
      handleRef.current = handle
      handle.setActive(latest.active)

      const media = window.matchMedia(REDUCED_MOTION_MQ)
      const syncMotion = () => handle.setReducedMotion(media.matches)
      let onScreen = true
      const syncPaused = () => handle.setPaused(!onScreen || document.hidden)
      const onLost = () => setFailed(true)
      const fit = () => {
        const { clientWidth, clientHeight } = target
        if (clientWidth > 0 && clientHeight > 0) {
          handle.resize(clientWidth, clientHeight)
        }
      }
      const resizer = new ResizeObserver(fit)
      const visibility = new IntersectionObserver(([entry]) => {
        onScreen = entry?.isIntersecting ?? true
        syncPaused()
      })
      const theme = new MutationObserver(() => handle.refreshColors())

      fit()
      syncMotion()
      media.addEventListener('change', syncMotion)
      document.addEventListener('visibilitychange', syncPaused)
      target.addEventListener('webglcontextlost', onLost)
      resizer.observe(target)
      visibility.observe(target)
      theme.observe(document.documentElement, {
        attributeFilter: ['data-signed-appearance'],
      })

      cleanup = () => {
        media.removeEventListener('change', syncMotion)
        document.removeEventListener('visibilitychange', syncPaused)
        target.removeEventListener('webglcontextlost', onLost)
        resizer.disconnect()
        visibility.disconnect()
        theme.disconnect()
        handle.dispose()
        handleRef.current = null
      }
    }

    start(canvas).catch(() => {
      if (!cancelled) setFailed(true)
    })

    return () => {
      cancelled = true
      cleanup()
    }
  }, [failed])

  return { canvasRef, shape: mood.shape, failed }
}
