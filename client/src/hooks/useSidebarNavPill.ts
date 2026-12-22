import { useLayoutEffect, useState, type RefObject } from 'react'

export type SidebarPillBox = {
  top: number
  height: number
  durationMs: number
  ready: boolean
}

const EMPTY_PILL: SidebarPillBox = {
  top: 0,
  height: 0,
  durationMs: 280,
  ready: false,
}

let lastPill: SidebarPillBox = EMPTY_PILL

function travelMs(distance: number) {
  return Math.round(Math.min(400, Math.max(220, 200 + distance * 0.4)))
}

export function useSidebarNavPill(
  navRef: RefObject<HTMLElement | null>,
  activeKey: string,
  collapsed: boolean,
): SidebarPillBox {
  const [box, setBox] = useState<SidebarPillBox>(() =>
    lastPill.ready ? lastPill : EMPTY_PILL,
  )

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    function measure() {
      const node = navRef.current
      if (!node) return
      const active = node.querySelector<HTMLElement>('[data-sidebar-active="true"]')
      if (!active) {
        lastPill = EMPTY_PILL
        setBox(EMPTY_PILL)
        return
      }
      const top = active.offsetTop
      const height = active.offsetHeight
      if (lastPill.ready && lastPill.top === top && lastPill.height === height) {
        setBox(lastPill)
        return
      }
      const next: SidebarPillBox = {
        top,
        height,
        durationMs: lastPill.ready ? travelMs(Math.abs(top - lastPill.top)) : 280,
        ready: true,
      }
      lastPill = next
      setBox(next)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [navRef, activeKey, collapsed])

  return box
}
