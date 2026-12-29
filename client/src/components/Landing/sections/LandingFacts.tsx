import type { StreamFact } from '../../../lib/moneyStream'

type Props = {
  facts: { id: StreamFact; label: string; value: string }[]
  onActiveChange: (fact: StreamFact | null) => void
}

/** Amounts beside the stream. Pointing at one lights its part. */
export function LandingFacts({ facts, onActiveChange }: Props) {
  return (
    <dl className="landing-facts">
      {facts.map(({ id, label, value }) => (
        <div
          key={id}
          className={`landing-fact is-${id}`}
          onPointerEnter={() => onActiveChange(id)}
          onPointerLeave={() => onActiveChange(null)}
        >
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
