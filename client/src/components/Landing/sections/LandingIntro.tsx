import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

type Props = {
  actions: ReactNode
}

export function LandingIntro({ actions }: Props) {
  const { t } = useTranslation()

  return (
    <div className="landing-intro">
      <h1>{t('landing.title')}</h1>
      <div className="landing-start">
        <p className="landing-line">{t('landing.line')}</p>
        <div className="landing-actions">{actions}</div>
        <p className="landing-notes">
          <span>{t('landing.example')}</span>
          <Link to="/privacy">{t('landing.privacy')}</Link>
          <Link to="/terms">{t('landing.terms')}</Link>
        </p>
      </div>
    </div>
  )
}
