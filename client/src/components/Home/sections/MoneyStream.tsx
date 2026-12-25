import { useEffect, useMemo, useRef, useState } from 'react'
import {
  moneyStreamShape,
  streamPartPath,
  type StreamFact,
} from '../../../lib/moneyStream'
import type { MoneyStreamHandle, MoneyStreamMood } from './moneyStreamScene'

type Props = {
  incomeCents: number
  expenseCents: number
  dimmed: boolean
  active: StreamFact | null
  label: string
}

const PARTS = ['leftover', 'out', 'missing'] as const

function canUseWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

export function MoneyStream({
  incomeCents,
  expenseCents,
  dimmed,
  active,
  label,
}: Props) {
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
      const { createMoneyStreamScene } = await import('./moneyStreamScene')
      if (cancelled) return

      const latest = latestRef.current
      const handle = createMoneyStreamScene(target, latest.mood)
      handleRef.current = handle
      handle.setActive(latest.active)

      const media = window.matchMedia('(prefers-reduced-motion: reduce)')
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

  return (
    <div className="week-stream-flow" role="img" aria-label={label}>
      {failed ? (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={`week-stream-flat${mood.shape.empty ? ' is-empty' : ''}${
            dimmed ? ' is-dimmed' : ''
          }${active ? ` is-lit-${active}` : ''}`}
        >
          {PARTS.map((part) => {
            const path = streamPartPath(mood.shape, part)
            return path ? <path key={part} d={path} className={`is-${part}`} /> : null
          })}
        </svg>
      ) : (
        <canvas ref={canvasRef} />
      )}
    </div>
  )
}
