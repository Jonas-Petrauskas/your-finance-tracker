import { useCountUp } from '../../../hooks/useCountUp'
import { formatWholeMoney } from '../../../lib/format'

type Props = {
  amountCents: number
  currency: string
  delayMs: number
}

/** Counts up to the amount. Screen readers get the final amount only. */
export function LandingAmount({ amountCents, currency, delayMs }: Props) {
  const counted = useCountUp(amountCents, delayMs)
  const final = formatWholeMoney(amountCents, currency)

  return (
    <>
      <span className="sr-only">{final}</span>
      <span className="landing-amount" aria-hidden="true">
        {/* Holds the full width, so nothing moves while counting. */}
        <span className="invisible">{final}</span>
        <span>{formatWholeMoney(counted, currency)}</span>
      </span>
    </>
  )
}
