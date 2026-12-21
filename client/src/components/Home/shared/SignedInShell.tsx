import { useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { AppBottomNav } from './AppBottomNav'
import { AppMoreScreen } from './AppMoreScreen'
import { AppSidebar, type SidebarNavKey } from './AppSidebar'
import { SignedInTopBar } from './SignedInTopBar'

type Props = {
  activeKey: SidebarNavKey
  focusLabel: string | null
  focusYear: number | null
  focusMonth: number | null
  footerNote?: string
  onAdd?: () => void
  children: ReactNode
}

export function SignedInShell({
  activeKey,
  focusLabel,
  focusYear,
  focusMonth,
  footerNote,
  onAdd,
  children,
}: Props) {
  const location = useLocation()
  const locationKey = `${location.pathname}${location.search}`
  const [more, setMore] = useState({ open: false, key: locationKey })
  const moreOpen = more.open && more.key === locationKey

  return (
    <div className="app-signed-in flex min-h-svh w-full">
      <AppSidebar
        activeKey={activeKey}
        focusLabel={focusLabel}
        focusYear={focusYear}
        focusMonth={focusMonth}
        footerNote={footerNote}
      />
      <div className="flex min-w-0 flex-1 flex-col pb-[calc(72px+env(safe-area-inset-bottom,0px))] lg:pb-0">
        <SignedInTopBar onAdd={onAdd} />
        {children}
      </div>
      <AppBottomNav
        activeKey={activeKey}
        focusYear={focusYear}
        focusMonth={focusMonth}
        moreOpen={moreOpen}
        onMore={() => setMore({ open: true, key: locationKey })}
      />
      <AppMoreScreen
        open={moreOpen}
        activeKey={activeKey}
        focusYear={focusYear}
        focusMonth={focusMonth}
        onClose={() => setMore({ open: false, key: locationKey })}
      />
    </div>
  )
}
