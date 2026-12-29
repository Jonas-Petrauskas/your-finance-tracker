import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export function LandingLegal() {
  const { t } = useTranslation()

  return (
    <p className="landing-legal">
      <Link to="/privacy">{t('landing.privacy')}</Link>
      <Link to="/terms">{t('landing.terms')}</Link>
    </p>
  )
}
