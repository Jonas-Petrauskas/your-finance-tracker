import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { preloadSignedInPages } from '../../../pages/lazyPages'
import { LoadingState } from '../../ui/LoadingState'
import { PageBoundary } from '../../ui/PageBoundary'
import { SignedInShell } from './SignedInShell'
import { sidebarKeyFromLocation } from './sidebarNav'
import {
  DEFAULT_SIGNED_IN_CHROME,
  SignedInChromeContext,
} from './signedInChromeContext'

export function SignedInLayout() {
  const [chrome, setChrome] = useState(DEFAULT_SIGNED_IN_CHROME)
  const location = useLocation()

  useEffect(() => {
    // Safari has no requestIdleCallback.
    const timer = window.setTimeout(preloadSignedInPages, 1500)
    return () => window.clearTimeout(timer)
  }, [])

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
        <PageBoundary
          resetKey={location.pathname}
          fallback={
            <main className="w-full px-5 py-4 md:px-9 md:py-7">
              <LoadingState />
            </main>
          }
        >
          <Outlet />
        </PageBoundary>
      </SignedInShell>
    </SignedInChromeContext.Provider>
  )
}
