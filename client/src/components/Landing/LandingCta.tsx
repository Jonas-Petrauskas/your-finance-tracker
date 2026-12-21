import { SignInButton, useAuth } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import iconArrow from '../../assets/landing/icon-arrow.svg'

export function LandingCta() {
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
