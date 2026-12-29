import { SignInButton, SignUpButton, useAuth } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const startClass = 'landing-button is-main'
const signInClass = 'landing-button'

export function LandingSignIn() {
  const { t } = useTranslation()
  const { isLoaded, isSignedIn } = useAuth()

  if (isLoaded && isSignedIn) {
    return (
      <Link to="/months" className={startClass}>
        {t('landing.openApp')}
      </Link>
    )
  }

  const start = (
    <button type="button" className={startClass} disabled={!isLoaded}>
      {t('landing.start')}
    </button>
  )
  const signIn = (
    <button type="button" className={signInClass} disabled={!isLoaded}>
      {t('landing.signIn')}
    </button>
  )

  // Clerk's buttons only work once it has loaded.
  if (!isLoaded) {
    return (
      <>
        {start}
        {signIn}
      </>
    )
  }

  return (
    <>
      <SignUpButton
        mode="modal"
        forceRedirectUrl="/months"
        signInForceRedirectUrl="/months"
      >
        {start}
      </SignUpButton>
      <SignInButton
        mode="modal"
        forceRedirectUrl="/months"
        signUpForceRedirectUrl="/months"
      >
        {signIn}
      </SignInButton>
    </>
  )
}
