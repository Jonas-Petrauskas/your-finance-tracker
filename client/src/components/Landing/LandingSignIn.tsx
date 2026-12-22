import { SignInButton, useAuth } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const signInClass =
  'inline-flex min-h-11 items-center justify-center rounded-[12px] bg-[#c7bba6] px-4 text-[14px] font-bold text-[#121412]'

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
