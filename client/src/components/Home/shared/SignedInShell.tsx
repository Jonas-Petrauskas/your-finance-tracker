import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useApplySignedSettings } from '../../../hooks/useApplySignedSettings'
import { usePhoneNavScrollHidden } from '../../../hooks/usePhoneNavScrollHidden'
import {
  clearNavFocus,
  readNavFocus,
  writeNavFocus,
} from '../../../lib/navFocus'
import { AppBottomNav } from './AppBottomNav'
import { AppMoreScreen } from './AppMoreScreen'
import { AppSidebar, type SidebarNavKey } from './AppSidebar'
import { HomeTopBar } from './HomeTopBar'
import { SignedInTopBar } from './SignedInTopBar'

type Props = {
  activeKey: SidebarNavKey
  focusYear: number | null
  focusMonth: number | null
  focusReady?: boolean
  onAdd?: () => void
  children: ReactNode
}

export function SignedInShell({
  activeKey,
  focusYear,
  focusMonth,
  focusReady = true,
  onAdd,
  children,
}: Props) {
  useApplySignedSettings()
  const location = useLocation()
  // A broken month link also marks Home in the nav, but it is not Home.
  const isHome = /^\/months\/?$/.test(location.pathname)
  const locationKey = `${location.pathname}${location.search}`
  const [more, setMore] = useState({ open: false, key: locationKey })
  const moreOpen = more.open && more.key === locationKey
  const phoneNavHidden = usePhoneNavScrollHidden(moreOpen, locationKey)
  const remembered = !focusReady ? readNavFocus() : null
  const navYear = focusYear ?? remembered?.year ?? null
  const navMonth = focusMonth ?? remembered?.month ?? null

  useEffect(() => {
    if (!focusReady) return
    if (focusYear != null && focusMonth != null) {
      writeNavFocus({ year: focusYear, month: focusMonth })
      return
    }
    clearNavFocus()
  }, [focusReady, focusYear, focusMonth])

  return (
    <div
      className="app-signed-in flex min-h-svh w-full"
      data-phone-nav={phoneNavHidden ? 'hidden' : 'shown'}
    >
      <div className="flex min-h-svh w-full" inert={moreOpen}>
        <AppSidebar
          activeKey={activeKey}
          focusYear={navYear}
          focusMonth={navMonth}
        />
        <div className="flex min-w-0 flex-1 flex-col pb-[var(--phone-nav-pad)] md:pb-0">
          {isHome ? (
            <HomeTopBar onAdd={onAdd} />
          ) : (
            <SignedInTopBar onAdd={onAdd} />
          )}
          {children}
        </div>
        <AppBottomNav
          activeKey={activeKey}
          focusYear={navYear}
          focusMonth={navMonth}
          moreOpen={moreOpen}
          hidden={phoneNavHidden}
          centerAdd={isHome}
          onAdd={onAdd}
          onMore={() => setMore({ open: true, key: locationKey })}
        />
      </div>
      <AppMoreScreen
        open={moreOpen}
        activeKey={activeKey}
        focusYear={navYear}
        focusMonth={navMonth}
        onClose={() => setMore({ open: false, key: locationKey })}
      />
    </div>
  )
}
