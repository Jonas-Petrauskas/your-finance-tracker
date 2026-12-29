import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../../ui/BrandLogo'
import { BrandTick } from '../../ui/BrandTick'

type Props = {
  showLabel?: boolean
  to?: string
}

export function BrandMark({ showLabel = true, to = '/' }: Props) {
  const { t } = useTranslation()

  return (
    <Link
      to={to}
      className="flex min-h-11 min-w-0 items-center"
      aria-label={t('landing.brand')}
    >
      {showLabel ? (
        <BrandLogo className="h-6 w-auto text-[var(--ink)]" />
      ) : (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--panel-raised)]">
          <BrandTick className="size-6" />
        </span>
      )}
    </Link>
  )
}
