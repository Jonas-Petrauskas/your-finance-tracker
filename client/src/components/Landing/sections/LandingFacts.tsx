import type { StreamFact } from '../../../lib/moneyStream'
import { LandingAmount } from '../shared/LandingAmount'

type Props = {
  facts: {
    id: StreamFact
    label: string
    amountCents: number
    delayMs: number
    /** Middle of the gap in the stream, in percent. */
    point: { x: number; y: number }
  }[]
  currency: string
  onActiveChange: (fact: StreamFact | null) => void
}

/** Amounts inside the stream. Pointing at one lights its part. */
export function LandingFacts({ facts, currency, onActiveChange }: Props) {
  return (
    <dl className="landing-facts">
      {facts.map(({ id, label, amountCents, delayMs, point }) => (
        <div
          key={id}
          className={`landing-fact is-${id}`}
          style={{
            left: `${point.x}%`,
            top: `${point.y}%`,
            animationDelay: `${delayMs}ms`,
          }}
          onPointerEnter={() => onActiveChange(id)}
          onPointerLeave={() => onActiveChange(null)}
        >
          <dt>{label}</dt>
          <dd>
            <LandingAmount
              amountCents={amountCents}
              currency={currency}
              delayMs={delayMs}
            />
          </dd>
        </div>
      ))}
    </dl>
  )
}
