import { useContext, useLayoutEffect } from 'react'
import {
  SignedInChromeContext,
  type SignedInChrome,
} from '../components/Home/shared/signedInChromeContext'

export function useSignedInChrome({
  focusYear,
  focusMonth,
  focusReady,
}: SignedInChrome) {
  const setChrome = useContext(SignedInChromeContext)

  useLayoutEffect(() => {
    setChrome?.({ focusYear, focusMonth, focusReady })
  }, [setChrome, focusYear, focusMonth, focusReady])
}
