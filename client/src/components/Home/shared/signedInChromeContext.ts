import { createContext, type Dispatch, type SetStateAction } from 'react'

export type SignedInChrome = {
  focusYear: number | null
  focusMonth: number | null
  focusReady: boolean
  onAdd?: () => void
}

export const DEFAULT_SIGNED_IN_CHROME: SignedInChrome = {
  focusYear: null,
  focusMonth: null,
  focusReady: false,
}

export const SignedInChromeContext = createContext<Dispatch<
  SetStateAction<SignedInChrome>
> | null>(null)
