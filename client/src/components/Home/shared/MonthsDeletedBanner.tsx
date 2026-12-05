import { useTranslation } from 'react-i18next'
import { HomeStatusBanner } from './HomeStatusBanner'

export type MonthsDeletedNotice = {
  label: string
}

type Props = {
  notice: MonthsDeletedNotice
}

export function MonthsDeletedBanner({ notice }: Props) {
  const { t } = useTranslation()

  return (
    <HomeStatusBanner
      title={t('home.deletedBannerTitle', { label: notice.label })}
    />
  )
}
