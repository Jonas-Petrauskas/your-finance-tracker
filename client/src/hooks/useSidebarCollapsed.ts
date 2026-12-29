import { useState, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'finance.sidebar.collapsed'
// An upright tablet has no room for the labeled sidebar beside the page.
const NARROW = '(max-width: 1023px)'

function readSaved() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === null ? null : saved === '1'
  } catch {
    return null
  }
}

function subscribeNarrow(onChange: () => void) {
  const media = window.matchMedia(NARROW)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function useSidebarCollapsed() {
  const [saved, setSaved] = useState(readSaved)
  const narrow = useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(NARROW).matches,
  )
  // Follow the screen until the person picks a side.
  const collapsed = saved ?? narrow

  function toggleCollapsed() {
    const next = !collapsed
    setSaved(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
    } catch {
      // Ignore storage failures; the rail still toggles for this visit.
    }
  }

  return { collapsed, toggleCollapsed }
}
