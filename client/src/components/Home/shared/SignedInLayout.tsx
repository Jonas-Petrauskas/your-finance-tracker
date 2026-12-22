import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SignedInShell } from './SignedInShell'
import { sidebarKeyFromLocation } from './sidebarNav'
import {
  DEFAULT_SIGNED_IN_CHROME,
  SignedInChromeContext,
} from './signedInChromeContext'

export function SignedInLayout() {
  const [chrome, setChrome] = useState(DEFAULT_SIGNED_IN_CHROME)
  const location = useLocation()

  return (
    <SignedInChromeContext.Provider value={setChrome}>
      <SignedInShell
        activeKey={sidebarKeyFromLocation(location.pathname, location.search)}
        focusLabel={chrome.focusLabel}
        focusYear={chrome.focusYear}
        focusMonth={chrome.focusMonth}
        focusReady={chrome.focusReady}
        onAdd={chrome.onAdd}
      >
        <Outlet />
      </SignedInShell>
    </SignedInChromeContext.Provider>
  )
}
