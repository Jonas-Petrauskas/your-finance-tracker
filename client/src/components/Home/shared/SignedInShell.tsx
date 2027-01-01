import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useAddPanelMonths } from '../../../hooks/useAddPanelMonths'
import { useApplySignedSettings } from '../../../hooks/useApplySignedSettings'
import { usePhoneNavScrollHidden } from '../../../hooks/usePhoneNavScrollHidden'
import {
  clearNavFocus,
  readNavFocus,
  writeNavFocus,
} from '../../../lib/navFocus'
import { AddTransactionPanel } from './AddTransactionPanel'
import { AppBottomNav } from './AppBottomNav'
import { AppMoreScreen } from './AppMoreScreen'
import { AppSidebar, type SidebarNavKey } from './AppSidebar'
import { SignedInTopBar } from './SignedInTopBar'

type Props = {
  activeKey: SidebarNavKey
  focusYear: number | null
  focusMonth: number | null
  focusReady?: boolean
  children: ReactNode
}

export function SignedInShell({
  activeKey,
  focusYear,
  focusMonth,
  focusReady = true,
  children,
}: Props) {
  useApplySignedSettings()
  const location = useLocation()
  const locationKey = `${location.pathname}${location.search}`
  const [more, setMore] = useState({ open: false, key: locationKey })
  const moreOpen = more.open && more.key === locationKey
  const [add, setAdd] = useState({ open: false, key: locationKey })
  const phoneNavHidden = usePhoneNavScrollHidden(moreOpen, locationKey)
  const remembered = !focusReady ? readNavFocus() : null
  const navYear = focusYear ?? remembered?.year ?? null
  const navMonth = focusMonth ?? remembered?.month ?? null

  const { months, focus, currency } = useAddPanelMonths(navYear, navMonth)
  const openAdd = focus
    ? () => setAdd({ open: true, key: locationKey })
    : undefined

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
          <SignedInTopBar activeKey={activeKey} onAdd={openAdd} />
          {children}
        </div>
        <AppBottomNav
          activeKey={activeKey}
          focusYear={navYear}
          focusMonth={navMonth}
          moreOpen={moreOpen}
          hidden={phoneNavHidden}
          onAdd={openAdd}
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
      {focus ? (
        <AddTransactionPanel
          open={add.open && add.key === locationKey}
          focus={focus}
          months={months}
          currency={currency}
          onClose={() => setAdd({ open: false, key: locationKey })}
        />
      ) : null}
    </div>
  )
}
