import { useEffect, useMemo, useRef, useState } from 'react'
import type {
  MoneyStreamHandle,
  MoneyStreamMood,
} from '../components/ui/moneyStreamScene'
import { moneyStreamShape, type StreamFact } from '../lib/moneyStream'
import { REDUCED_MOTION_MQ } from '../lib/motion'
import type { StreamLook } from '../lib/streamLooks'

type Options = {
  incomeCents: number
  expenseCents: number
  dimmed: boolean
  active: StreamFact | null
  look: StreamLook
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
  look,
}: Options) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const handleRef = useRef<MoneyStreamHandle | null>(null)
  const [failed, setFailed] = useState(() => !canUseWebGL())
  const mood = useMemo<MoneyStreamMood>(
    () => ({ shape: moneyStreamShape(incomeCents, expenseCents, look.path), dimmed }),
    [dimmed, expenseCents, incomeCents, look],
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
      // Three.js loads on its own so the rest of the page does not wait for it.
      const { createMoneyStreamScene } = await import(
        '../components/ui/moneyStreamScene'
      )
      if (cancelled) return

      const latest = latestRef.current
      const handle = createMoneyStreamScene(target, latest.mood, look)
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
      // Text sits on top of the canvas, so follow the mouse on the window.
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return
        const box = target.getBoundingClientRect()
        handle.setPointer({
          x: (event.clientX - box.left) / box.width,
          y: (event.clientY - box.top) / box.height,
        })
      }
      const onPointerOut = () => handle.setPointer(null)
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
      if (look.followsPointer) {
        window.addEventListener('pointermove', onPointerMove)
        document.documentElement.addEventListener('pointerleave', onPointerOut)
      }
      resizer.observe(target)
      visibility.observe(target)
      theme.observe(document.documentElement, {
        attributeFilter: ['data-signed-appearance'],
      })

      cleanup = () => {
        media.removeEventListener('change', syncMotion)
        document.removeEventListener('visibilitychange', syncPaused)
        target.removeEventListener('webglcontextlost', onLost)
        window.removeEventListener('pointermove', onPointerMove)
        document.documentElement.removeEventListener('pointerleave', onPointerOut)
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
  }, [failed, look])

  return { canvasRef, shape: mood.shape, failed }
}
