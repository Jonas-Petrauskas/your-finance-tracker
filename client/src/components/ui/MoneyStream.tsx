import { useMoneyStream } from '../../hooks/useMoneyStream'
import { streamPartPath, type StreamFact } from '../../lib/moneyStream'
import { HOME_LOOK, type StreamLook } from '../../lib/streamLooks'

type Props = {
  incomeCents: number
  expenseCents: number
  dimmed: boolean
  active: StreamFact | null
  label: string
  className?: string
  /** Changing this needs a new `key`, so the canvas starts over. */
  look?: StreamLook
}

const PARTS = ['leftover', 'out', 'missing'] as const

export function MoneyStream({
  incomeCents,
  expenseCents,
  dimmed,
  active,
  label,
  className = '',
  look = HOME_LOOK,
}: Props) {
  const { canvasRef, shape, failed } = useMoneyStream({
    incomeCents,
    expenseCents,
    dimmed,
    active,
    look,
  })

  return (
    <div className={`money-stream ${className}`} role="img" aria-label={label}>
      {failed ? (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={`money-stream-flat${shape.empty ? ' is-empty' : ''}${
            dimmed ? ' is-dimmed' : ''
          }${active ? ` is-lit-${active}` : ''}`}
        >
          {PARTS.map((part) => {
            const path = streamPartPath(shape, part, look.path)
            return path ? <path key={part} d={path} className={`is-${part}`} /> : null
          })}
        </svg>
      ) : (
        <canvas ref={canvasRef} />
      )}
    </div>
  )
}
