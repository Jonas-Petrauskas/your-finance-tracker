import type { HomePulseSnapshot } from '../../../lib/homePulse'
import { AttentionPanel } from './AttentionPanel'
import {
  AttentionPanelSkeleton,
  WeekPulseSkeleton,
} from './WeekPulseSkeleton'
import { WeekPulse } from './WeekPulse'

type Props = {
  pulse: HomePulseSnapshot | null
  currency: string
  loading?: boolean
  onLogSpend?: () => void
}

export function HomePulseSection({
  pulse,
  currency,
  loading = false,
  onLogSpend,
}: Props) {
  if (loading || !pulse) {
    return (
      <>
        <div className="lg:hidden">
          <WeekPulseSkeleton />
        </div>
        <div className="hidden gap-[18px] lg:flex">
          <div className="min-w-0 flex-1">
            <WeekPulseSkeleton showActions={false} tall />
          </div>
          <div className="min-w-0 flex-1">
            <AttentionPanelSkeleton />
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="lg:hidden">
        <WeekPulse
          pulse={pulse}
          currency={currency}
          onLogSpend={onLogSpend}
        />
      </div>
      <div className="hidden gap-[18px] lg:flex">
        <div className="min-w-0 flex-1">
          <WeekPulse
            pulse={pulse}
            currency={currency}
            showActions={false}
            onLogSpend={onLogSpend}
          />
        </div>
        <div className="min-w-0 flex-1">
          <AttentionPanel pulse={pulse} currency={currency} />
        </div>
      </div>
    </>
  )
}
