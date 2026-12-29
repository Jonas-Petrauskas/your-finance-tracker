import { SignInButton, SignUpButton, useAuth } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { LandingButton, LandingButtonLink } from './shared/LandingButton'

export function LandingSignIn() {
  const { t } = useTranslation()
  const { isLoaded, isSignedIn } = useAuth()

  if (isLoaded && isSignedIn) {
    return (
      <LandingButtonLink to="/months">{t('landing.openApp')}</LandingButtonLink>
    )
  }

  const start = (
    <LandingButton main disabled={!isLoaded}>
      {t('landing.start')}
    </LandingButton>
  )
  const signIn = (
    <LandingButton disabled={!isLoaded}>
      <span className="landing-account">{t('landing.account')}</span>
      {t('landing.signIn')}
    </LandingButton>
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
