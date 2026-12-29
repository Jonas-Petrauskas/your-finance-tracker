import { useTranslation } from 'react-i18next'

/** Without an email it shows a clear gap, so it cannot be missed. */
export function LegalContact({ email }: { email: string }) {
  const { t } = useTranslation()

  return (
    <section>
      <h2>{t('legal.contact.heading')}</h2>
      {email ? (
        <p>
          {t('legal.contact.body')} <a href={`mailto:${email}`}>{email}</a>
        </p>
      ) : (
        <p className="legal-missing">{t('legal.contact.missing')}</p>
      )}
    </section>
  )
}
