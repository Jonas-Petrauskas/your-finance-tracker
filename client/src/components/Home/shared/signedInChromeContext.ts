import { createContext, type Dispatch, type SetStateAction } from 'react'
import type { SidebarNavKey } from './AppSidebar'

export type SignedInChrome = {
  activeKey: SidebarNavKey
  focusLabel: string | null
  focusYear: number | null
  focusMonth: number | null
  focusReady: boolean
  onAdd?: () => void
}

export const DEFAULT_SIGNED_IN_CHROME: SignedInChrome = {
  activeKey: 'months',
  focusLabel: null,
  focusYear: null,
  focusMonth: null,
  focusReady: false,
}

export const SignedInChromeContext = createContext<Dispatch<
  SetStateAction<SignedInChrome>
> | null>(null)
