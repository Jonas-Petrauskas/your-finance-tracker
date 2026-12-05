import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'

type Props = {
  currency: string
  bankBalanceCents: number
  leftCents: number
  onOpenGoals: () => void
}

export function WealthProjectedBuffer({
  currency,
  bankBalanceCents,
  leftCents,
  onOpenGoals,
}: Props) {
  const { t } = useTranslation()
  const projectedCents = bankBalanceCents + leftCents

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl border border-[#dbdfd3] bg-[#e9f1db] p-[17px]">
      <div className="flex flex-col gap-[5px]">
        <h2 className="text-[22px] font-bold leading-[30px] text-[#202a20]">
          {t('month.wealth.projectedTitle')}
        </h2>
        <p className="text-[13px] leading-[18px] text-[#526054]">
          {t('month.wealth.projectedHint')}
        </p>
      </div>

      <p className="text-[36px] font-bold leading-10 tracking-[-1.4px] text-[#202a20]">
        {formatMoney(projectedCents, currency)}
      </p>

      <p className="text-[13px] leading-[18px] text-[#526054]">
        {t('month.wealth.projectedBreakdown', {
          cash: formatMoney(bankBalanceCents, currency),
          left: formatMoney(leftCents, currency),
        })}
      </p>

      <button
        type="button"
        onClick={onOpenGoals}
        className="inline-flex w-fit items-center justify-center rounded-[10px] border border-[#dbdfd3] bg-white px-[9px] py-[7px] text-xs font-semibold leading-[17px] text-[#202a20]"
      >
        {t('month.wealth.seeGoals')}
      </button>
    </section>
  )
}
