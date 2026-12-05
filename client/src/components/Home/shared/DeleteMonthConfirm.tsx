import { useTranslation } from 'react-i18next'
import iconBack from '../../../assets/home/icon-back.svg'
import type { MonthListItem } from '../../../lib/types'
import { BrandMark } from './BrandMark'

type Props = {
  month: MonthListItem
  nextMonth: MonthListItem | null
  titleId: string
  onConfirm: () => void
  onCancel: () => void
}

function monthLongName(year: number, month: number, locale: string) {
  return new Intl.DateTimeFormat(locale, { month: 'long' }).format(
    new Date(year, month - 1, 1),
  )
}

export function DeleteMonthConfirm({
  month,
  nextMonth,
  titleId,
  onConfirm,
  onCancel,
}: Props) {
  const { t, i18n } = useTranslation()
  const name = monthLongName(month.year, month.month, i18n.language)
  const nextName = nextMonth
    ? monthLongName(nextMonth.year, nextMonth.month, i18n.language)
    : null

  return (
    <div className="flex min-h-svh w-full flex-col">
      <header className="flex w-full items-center bg-white px-5 py-[15px] lg:px-11">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[#dbdfd3] bg-white px-[14px] py-[11px]"
          >
            <img
              src={iconBack}
              alt=""
              width={16}
              height={16}
              className="size-4"
            />
            <span className="text-[13px] font-bold leading-[19px] text-[#202a20]">
              {t('legal.back')}
            </span>
          </button>
          <BrandMark />
        </div>
      </header>

      <div className="flex w-full flex-1 flex-col items-center px-5 py-6 lg:px-10 lg:py-[55px]">
        <div className="flex w-full max-w-[510px] flex-col gap-[17px] rounded-2xl border border-[#dbdfd3] bg-white p-[18px] lg:p-8">
          <div className="flex flex-col gap-1.5">
            <p className="text-[10px] font-bold leading-[14px] tracking-[1.2px] text-[#526054]">
              {t('home.deleteMonth.eyebrow')}
            </p>
            <h2
              id={titleId}
              className="text-[35px] font-bold leading-[38px] tracking-[-1.54px] text-[#202a20]"
            >
              {t('home.deleteMonth.title', { label: month.label })}
            </h2>
            <p className="text-sm leading-5 text-[#526054]">
              {nextName
                ? t('home.deleteMonth.body', { name, nextName })
                : t('home.deleteMonth.bodySolo', { name })}
            </p>
          </div>

          <div className="rounded-[10px] bg-[#f9ece8] p-3">
            <p className="text-[13px] font-bold leading-[19px] text-[#923b33]">
              {t('home.deleteMonth.warning')}
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#dbdfd3] bg-white px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[#202a20]"
          >
            {t('home.deleteMonth.keep', { name })}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex w-full items-center justify-center rounded-[10px] bg-[#923b33] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-white"
          >
            {t('home.deleteMonth.confirm', { name })}
          </button>
        </div>
      </div>
    </div>
  )
}
