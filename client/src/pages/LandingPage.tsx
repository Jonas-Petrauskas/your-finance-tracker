import { SignInButton, useAuth } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import brandMark from '../assets/landing/brand-mark.svg'
import iconArrow from '../assets/landing/icon-arrow.svg'
import { LandingFeatures } from '../components/Landing/LandingFeatures'
import { LandingFooter } from '../components/Landing/LandingFooter'
import { LandingWeekPreview } from '../components/Landing/LandingWeekPreview'

const signInClass =
  'rounded-[10px] border border-[#dbdfd3] bg-white px-3.5 py-[11px] text-[13px] font-bold text-[#202a20]'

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
    <>
      <img src={iconArrow} alt="" width={16} height={16} className="shrink-0" />
      <span>{isSignedIn ? t('landing.ctaSignedIn') : t('landing.cta')}</span>
    </>
  )

  const className =
    'inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#ddf29b] px-3.5 py-[11px] text-[13px] font-bold text-[#202a20] lg:w-auto'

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
    <div className="flex min-h-svh w-full flex-col bg-[#f7f6ef] text-[#202a20]">
      <header className="flex items-center gap-2.5 bg-white px-5 py-[15px] lg:px-11">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div className="flex shrink-0 items-center rounded-lg bg-[#233b2b] p-1.5">
            <img
              src={brandMark}
              alt=""
              width={19}
              height={19}
              className="size-[19px]"
            />
          </div>
          <p className="truncate text-[15px] font-bold leading-[21px] text-[#202a20]">
            {t('landing.brand')}
          </p>
        </div>
        <LandingSignIn />
      </header>

      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-5 py-[22px] lg:gap-6 lg:px-11 lg:py-[34px]">
        <section className="flex w-full flex-col items-stretch gap-6 rounded-[21px] bg-[#233b2b] p-[19px] lg:flex-row lg:items-center lg:gap-[42px] lg:p-10">
          <div className="flex min-w-0 flex-1 flex-col gap-[15px]">
            <p className="text-[10px] font-bold tracking-[1.2px] text-[#ddf29b]">
              {t('landing.eyebrow')}
            </p>
            <h1 className="display text-[33px] font-bold leading-9 tracking-[-1.4px] text-white lg:text-[56px] lg:leading-[60px]">
              <span className="block">{t('landing.headlineLine1')}</span>
              <span className="block">{t('landing.headlineLine2')}</span>
            </h1>
            <p className="text-sm leading-5 text-[#c9dcbf] lg:text-[17px] lg:leading-6">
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
