import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import brandMark from '../assets/brand-mark.svg'
import iconBack from '../assets/landing/icon-back.svg'

type LegalDoc = 'privacy' | 'terms'

const SECTION_COUNTS: Record<LegalDoc, number> = {
  privacy: 7,
  terms: 7,
}

const outlineBtn =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-2.5 text-sm font-bold text-[var(--ink)]'

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { t } = useTranslation()
  const sectionCount = SECTION_COUNTS[doc]

  return (
    <div className="flex min-h-svh w-full flex-col bg-[var(--paper)] text-[var(--ink)]">
      <header className="flex items-center bg-[var(--panel)] px-5 py-4 lg:px-11">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Link to="/" className={outlineBtn}>
            <img src={iconBack} alt="" width={16} height={16} className="shrink-0" />
            <span>{t('legal.back')}</span>
          </Link>
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex shrink-0 items-center rounded-lg bg-[var(--brand)] p-1.5">
              <img
                src={brandMark}
                alt=""
                width={19}
                height={19}
                className="size-5"
              />
            </div>
            <p className="truncate text-sm font-bold leading-5 text-[var(--ink)]">
              {t('landing.brand')}
            </p>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center px-5 py-6 lg:px-5 lg:pb-6 lg:pt-14">
        <article className="flex w-full max-w-[510px] flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[18px]">
          <header className="flex flex-col gap-1.5">
            <p className="text-[10px] font-bold tracking-widest text-[var(--muted)]">
              {t('legal.eyebrow')}
            </p>
            <h1 className="display text-[35px] font-bold leading-[38px] tracking-tight text-[var(--ink)]">
              {t(`legal.${doc}.title`)}
            </h1>
            <p className="text-sm leading-5 text-[var(--muted)]">
              {t(`legal.${doc}.subtitle`)}
            </p>
          </header>

          <div className="flex flex-col gap-2 rounded-lg bg-[var(--brand-soft)] p-3.5">
            <p className="text-sm font-bold leading-5 text-[var(--ink)]">
              {t('legal.placeholderTitle')}
            </p>
            <p className="text-[13px] leading-[19px] text-[var(--muted)]">
              {t('legal.placeholderBody')}
            </p>
          </div>

          <div className="flex flex-col gap-6 text-left">
            <p className="text-xs text-[var(--muted)]">{t(`legal.${doc}.updated`)}</p>
            {Array.from({ length: sectionCount }, (_, i) => {
              const n = i + 1
              return (
                <section key={n}>
                  <h2 className="display text-base font-bold tracking-tight text-[var(--ink)]">
                    {t(`legal.${doc}.s${n}.heading`)}
                  </h2>
                  <p className="mt-2 text-sm leading-5 text-[var(--muted)]">
                    {t(`legal.${doc}.s${n}.body`)}
                  </p>
                </section>
              )
            })}
            <p className="border-t border-[var(--line)] pt-4 text-xs leading-4 text-[var(--muted)]">
              {t('legal.footerNote')}
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--brand)] px-3.5 py-2.5 text-sm font-bold text-[var(--panel)]"
          >
            {t('legal.backToLanding')}
          </Link>
        </article>
      </main>
    </div>
  )
}

export function PrivacyPage() {
  return <LegalPage doc="privacy" />
}

export function TermsPage() {
  return <LegalPage doc="terms" />
}
