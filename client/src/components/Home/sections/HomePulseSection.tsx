import type { HomePulseSnapshot } from '../../../lib/homePulse'
import { AttentionPanel } from './AttentionPanel'
import { WeekPulse } from './WeekPulse'

type Props = {
  pulse: HomePulseSnapshot
  currency: string
}

export function HomePulseSection({ pulse, currency }: Props) {
  return (
    <>
      <div className="lg:hidden">
        <WeekPulse pulse={pulse} currency={currency} />
      </div>
      <div className="hidden gap-[18px] lg:flex">
        <div className="min-w-0 flex-1">
          <WeekPulse pulse={pulse} currency={currency} showActions={false} />
        </div>
        <div className="min-w-0 flex-1">
          <AttentionPanel pulse={pulse} currency={currency} />
        </div>
      </div>
    </>
  )
}
