import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { LegalArticle } from '../components/Legal/sections/LegalArticle'
import { LegalContact } from '../components/Legal/sections/LegalContact'
import { BrandLogo } from '../components/ui/BrandLogo'
import { useScrollToTop } from '../hooks/useScrollToTop'
import {
  LEGAL_CONTACT_EMAIL,
  type LegalDoc,
  type LegalSection,
} from '../lib/legal'

function LegalPage({ doc }: { doc: LegalDoc }) {
  const { t } = useTranslation()
  const other: LegalDoc = doc === 'privacy' ? 'terms' : 'privacy'
  useScrollToTop()

  return (
    <div className="legal-page">
      <div className="legal-panel">
        <Link to="/" className="legal-logo" aria-label={t('legal.home')}>
          <BrandLogo />
        </Link>
        <main>
          <LegalArticle
            title={t(`legal.${doc}.title`)}
            intro={t(`legal.${doc}.intro`)}
            updated={t('legal.updated')}
            sections={
              t(`legal.${doc}.sections`, {
                returnObjects: true,
              }) as LegalSection[]
            }
            contact={<LegalContact email={LEGAL_CONTACT_EMAIL} />}
          />
        </main>
        <nav className="legal-nav">
          <Link to="/">{t('legal.home')}</Link>
          <Link to={`/${other}`}>{t(`legal.${other}.title`)}</Link>
        </nav>
      </div>
    </div>
  )
}

export function PrivacyPage() {
  return <LegalPage doc="privacy" />
}

export function TermsPage() {
  return <LegalPage doc="terms" />
}
