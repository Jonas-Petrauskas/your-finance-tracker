import { useTranslation } from 'react-i18next'
import brandMark from '../../../assets/home/brand-mark.svg'

type Props = {
  showLabel?: boolean
}

export function BrandMark({ showLabel = true }: Props) {
  const { t } = useTranslation()

  return (
    <div className="flex min-w-0 items-center gap-2">
      <div className="flex shrink-0 items-center rounded-lg bg-[#233b2b] p-1.5">
        <img
          src={brandMark}
          alt=""
          width={19}
          height={19}
          className="size-[19px]"
        />
      </div>
      {showLabel ? (
        <p className="truncate text-[15px] font-bold leading-[21px] text-[#202a20]">
          {t('landing.brand')}
        </p>
      ) : null}
    </div>
  )
}
