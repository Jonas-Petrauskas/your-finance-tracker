import { useEffect, useMemo, useRef, useState } from 'react'
import { spendShare } from '../../../lib/spendShare'
import {
  canUseWebGL,
  createWeekLiquidScene,
  type WeekLiquidHandle,
  type WeekLiquidMood,
} from './weekLiquidScene'

type Props = {
  incomeCents: number
  expenseCents: number
  incomplete: boolean
  negative: boolean
  label: string
}

function moodFromMoney(
  incomeCents: number,
  expenseCents: number,
  incomplete: boolean,
  negative: boolean,
): WeekLiquidMood {
  const share = spendShare(incomeCents, expenseCents)
  return {
    leftoverShare: share.leftoverShare,
    spentShare: share.spentShare,
    hasIncome: incomeCents > 0,
    negative,
    incomplete,
  }
}

export function WeekLiquidSphere({
  incomeCents,
  expenseCents,
  incomplete,
  negative,
  label,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const handleRef = useRef<WeekLiquidHandle | null>(null)
  const [fallback, setFallback] = useState(() => !canUseWebGL())
  const mood = useMemo(
    () => moodFromMoney(incomeCents, expenseCents, incomplete, negative),
    [expenseCents, incomeCents, incomplete, negative],
  )
  const moodRef = useRef(mood)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || fallback) {
      return
    }

    let handle: WeekLiquidHandle
    try {
      handle = createWeekLiquidScene(canvas, moodRef.current)
    } catch {
      setFallback(true)
      return
    }
    handleRef.current = handle
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => handle.setReducedMotion(media.matches)
    syncMotion()
    media.addEventListener('change', syncMotion)

    const stage = canvas.parentElement
    const resize = () => {
      const width = stage?.clientWidth || canvas.clientWidth || 320
      handle.resize(width, width)
    }
    resize()
    const observer = new ResizeObserver(resize)
    if (stage) {
      observer.observe(stage)
    }

    return () => {
      media.removeEventListener('change', syncMotion)
      observer.disconnect()
      handle.dispose()
      handleRef.current = null
    }
  }, [fallback])

  useEffect(() => {
    moodRef.current = mood
    handleRef.current?.setMood(mood)
  }, [mood])

  if (fallback) {
    return (
      <div
        className={`week-liquid-fallback${negative ? ' is-negative' : ''}${
          incomplete ? ' is-incomplete' : ''
        }`}
        role="img"
        aria-label={label}
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className="week-liquid-canvas"
      role="img"
      aria-label={label}
    />
  )
}
