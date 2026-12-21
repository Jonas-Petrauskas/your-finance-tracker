import { SignInButton, useAuth } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const signInClass =
  'rounded-[10px] border border-[#dbdfd3] bg-white px-3.5 py-[11px] text-[13px] font-bold text-[#202a20]'

export function LandingSignIn() {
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
