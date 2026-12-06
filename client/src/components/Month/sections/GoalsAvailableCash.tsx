import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'

type Props = {
  availableCents: number
  currency: string
}

export function GoalsAvailableCash({ availableCents, currency }: Props) {
  const { t } = useTranslation()

  return (
    <section className="flex w-full flex-col gap-[5px] rounded-2xl border border-[#dbdfd3] bg-[#e9f1db] p-4">
      <p className="text-[10px] font-bold tracking-[1.2px] text-[#526054]">
        {t('month.goals.availableLabel')}
      </p>
      <p className="text-[36px] font-bold leading-10 tracking-[-1.4px] text-[#202a20]">
        {formatMoney(availableCents, currency)}
      </p>
      <p className="text-[13px] leading-[18px] text-[#526054]">
        {t('month.goals.availableHint')}
      </p>
    </section>
  )
}
