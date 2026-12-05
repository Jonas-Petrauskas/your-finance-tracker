import { useTranslation } from 'react-i18next'
import iconCheckPaid from '../../../assets/home/icon-check-paid.svg'

type Props = {
  name: string
}

export function BillsPaidBanner({ name }: Props) {
  const { t } = useTranslation()

  return (
    <div
      className="flex w-full items-center gap-2.5 rounded-[10px] bg-[#e9f1db] px-3 py-[11px]"
      role="status"
    >
      <img
        src={iconCheckPaid}
        alt=""
        width={18}
        height={18}
        className="size-[18px] shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-[#233b2b]">
        <p className="text-[13px] font-bold leading-[18px]">
          {t('month.bills.paidBannerTitle', { name })}
        </p>
        <p className="text-xs leading-[17px]">
          {t('month.bills.paidBannerHint')}
        </p>
      </div>
    </div>
  )
}
