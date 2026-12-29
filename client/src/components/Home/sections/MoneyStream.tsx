import { useMoneyStream } from '../../../hooks/useMoneyStream'
import { streamPartPath, type StreamFact } from '../../../lib/moneyStream'

type Props = {
  incomeCents: number
  expenseCents: number
  dimmed: boolean
  active: StreamFact | null
  label: string
}

const PARTS = ['leftover', 'out', 'missing'] as const

export function MoneyStream({
  incomeCents,
  expenseCents,
  dimmed,
  active,
  label,
}: Props) {
  const { canvasRef, shape, failed } = useMoneyStream({
    incomeCents,
    expenseCents,
    dimmed,
    active,
  })

  return (
    <div className="week-stream-flow" role="img" aria-label={label}>
      {failed ? (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={`week-stream-flat${shape.empty ? ' is-empty' : ''}${
            dimmed ? ' is-dimmed' : ''
          }${active ? ` is-lit-${active}` : ''}`}
        >
          {PARTS.map((part) => {
            const path = streamPartPath(shape, part)
            return path ? <path key={part} d={path} className={`is-${part}`} /> : null
          })}
        </svg>
      ) : (
        <canvas ref={canvasRef} />
      )}
    </div>
  )
}
