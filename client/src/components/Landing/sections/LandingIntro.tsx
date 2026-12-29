import { useTranslation } from 'react-i18next'

export function LandingIntro() {
  const { t } = useTranslation()

  return (
    <div className="landing-intro">
      <h1>{t('landing.title')}</h1>
      <p>
        <span>{t('landing.line')}</span> <span>{t('landing.noBank')}</span>
      </p>
    </div>
  )
}
