import type { MonthlySummary } from '../../../lib/types'
import { WealthBalances } from './WealthBalances'
import { WealthProjectedBuffer } from './WealthProjectedBuffer'

type Props = {
  summary: MonthlySummary
  currency: string
  monthId: string
  bankBalanceCents: number
  year: number
  month: number
  onOpenGoals: () => void
}

export function WealthTab({
  summary,
  currency,
  monthId,
  bankBalanceCents,
  year,
  month,
  onOpenGoals,
}: Props) {
  return (
    <div className="flex flex-col gap-[14px] lg:flex-row lg:items-start lg:gap-[18px]">
      <WealthBalances
        monthId={monthId}
        year={year}
        month={month}
        currency={currency}
        bankBalanceCents={bankBalanceCents}
      />
      <WealthProjectedBuffer
        currency={currency}
        bankBalanceCents={bankBalanceCents}
        leftCents={summary.leftCents}
        onOpenGoals={onOpenGoals}
      />
    </div>
  )
}
