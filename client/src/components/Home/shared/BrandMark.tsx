import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import brandMark from '../../../assets/brand-mark.svg'

type Props = {
  showLabel?: boolean
  to?: string
}

export function BrandMark({ showLabel = true, to = '/' }: Props) {
  const { t } = useTranslation()

  return (
    <Link
      to={to}
      className="flex min-h-11 min-w-0 items-center gap-2"
      aria-label={t('landing.brand')}
    >
      <div className="flex shrink-0 items-center rounded-lg bg-[var(--panel-raised)] p-1.5">
        <img
          src={brandMark}
          alt=""
          width={19}
          height={19}
          className="size-[19px]"
        />
      </div>
      {showLabel ? (
        <p className="truncate text-[15px] font-bold leading-[21px] text-[var(--ink)]">
          {t('landing.brand')}
        </p>
      ) : null}
    </Link>
  )
}
