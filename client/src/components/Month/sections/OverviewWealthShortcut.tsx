import { useTranslation } from 'react-i18next'
import iconArrow from '../../../assets/home/icon-arrow.svg'
import { formatMoney } from '../../../lib/format'

type Props = {
  netWorthCents: number
  currency: string
  onOpenWealth: () => void
}

export function OverviewWealthShortcut({
  netWorthCents,
  currency,
  onOpenWealth,
}: Props) {
  const { t } = useTranslation()

  return (
    <section className="rounded-2xl border border-[#dbdfd3] bg-white p-[15px]">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold leading-[18px] text-[#526054]">
            {t('month.overview.cashSavings')}
          </p>
          <p className="text-2xl font-bold leading-[33px] text-[#202a20]">
            {formatMoney(netWorthCents, currency)}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenWealth}
          className="inline-flex shrink-0 items-center justify-center gap-[7px] rounded-[10px] border border-[#dbdfd3] bg-white px-[9px] py-[7px] text-[12px] font-semibold leading-[17px] text-[#202a20]"
        >
          <img
            src={iconArrow}
            alt=""
            width={15}
            height={15}
            className="size-[15px]"
          />
          {t('month.overview.viewWealth')}
        </button>
      </div>
    </section>
  )
}
