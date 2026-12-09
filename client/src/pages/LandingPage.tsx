import { SignInButton, useAuth } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import brandMark from '../assets/brand-mark.svg'
import { LandingFeatures } from '../components/Landing/LandingFeatures'
import { LandingFooter } from '../components/Landing/LandingFooter'
import { LandingWeekPreview } from '../components/Landing/LandingWeekPreview'

const signInClass =
  'rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3.5 py-[11px] text-[13px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-soft)]'

function LandingSignIn() {
  const { t } = useTranslation()
  const { isLoaded, isSignedIn } = useAuth()

  if (!isLoaded) {
    return <span className={`${signInClass} opacity-60`}>{t('landing.signIn')}</span>
  }

  if (isSignedIn) {
    return (
      <Link to="/months" className={signInClass}>
        {t('landing.openApp')}
      </Link>
    )
  }

  return (
    <SignInButton mode="modal" forceRedirectUrl="/months">
      <button type="button" className={signInClass}>
        {t('landing.signIn')}
      </button>
    </SignInButton>
  )
}

function LandingCta() {
  const { t } = useTranslation()
  const { isLoaded, isSignedIn } = useAuth()

  const label = (
    <span>{isSignedIn ? t('landing.ctaSignedIn') : t('landing.cta')}</span>
  )

  const className =
    'inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--brand-accent)] px-4 py-[11px] text-[13px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--panel)] lg:w-auto'

  if (!isLoaded) {
    return (
      <span className={`${className} opacity-60`} aria-hidden>
        {label}
      </span>
    )
  }

  if (isSignedIn) {
    return (
      <Link to="/months" className={className}>
        {label}
      </Link>
    )
  }

  return (
    <SignInButton mode="modal" forceRedirectUrl="/months">
      <button type="button" className={className}>
        {label}
      </button>
    </SignInButton>
  )
}

export function LandingPage() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-svh w-full flex-col bg-[var(--paper)] text-[var(--ink)]">
      <header className="flex items-center gap-2.5 border-b border-[var(--line)] bg-[var(--panel)] px-5 py-[15px] lg:px-11">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div className="flex shrink-0 items-center rounded-lg bg-[var(--brand)] p-1.5">
            <img
              src={brandMark}
              alt=""
              width={19}
              height={19}
              className="size-[19px]"
            />
          </div>
          <p className="truncate text-[15px] font-bold leading-[21px] text-[var(--ink)]">
            {t('landing.brand')}
          </p>
        </div>
        <LandingSignIn />
      </header>

      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-10 px-5 py-[22px] lg:gap-12 lg:px-11 lg:py-[34px]">
        <section className="flex w-full flex-col items-stretch gap-8 lg:flex-row lg:items-center lg:gap-12">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <h1 className="display text-[33px] font-bold leading-9 tracking-[-0.03em] text-[var(--ink)] lg:text-[52px] lg:leading-[56px]">
              <span className="block">{t('landing.headlineLine1')}</span>
              <span className="block">{t('landing.headlineLine2')}</span>
            </h1>
            <p className="max-w-[42ch] text-sm leading-5 text-[var(--muted)] lg:text-[17px] lg:leading-6">
              {t('landing.blurb')}
            </p>
            <LandingCta />
          </div>
          <div className="w-full min-w-0 flex-1">
            <LandingWeekPreview />
          </div>
        </section>

        <LandingFeatures />
      </main>

      <LandingFooter />
    </div>
  )
}
