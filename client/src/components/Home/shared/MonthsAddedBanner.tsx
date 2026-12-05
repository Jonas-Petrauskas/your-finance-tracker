import { useTranslation } from 'react-i18next'
import { HomeStatusBanner } from './HomeStatusBanner'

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
    <HomeStatusBanner
      title={t('home.savedBannerTitle', { label: notice.label })}
      hint={t('home.savedBannerHint', { month: monthName })}
    />
  )
}
