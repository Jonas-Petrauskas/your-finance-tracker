import { useTranslation } from 'react-i18next'
import iconCheckPaid from '../../../assets/home/icon-check-paid.svg'

export type MonthsAddedNotice = {
  label: string
  year: number
  month: number
}

type Props = {
  notice: MonthsAddedNotice
}

export function MonthsAddedBanner({ notice }: Props) {
  const { t, i18n } = useTranslation()
  const monthName = new Intl.DateTimeFormat(i18n.language, {
    month: 'long',
  }).format(new Date(notice.year, notice.month - 1, 1))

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
          {t('home.savedBannerTitle', { label: notice.label })}
        </p>
        <p className="text-xs leading-[17px]">
          {t('home.savedBannerHint', { month: monthName })}
        </p>
      </div>
    </div>
  )
}
