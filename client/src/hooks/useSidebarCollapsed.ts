import { useState } from 'react'

const STORAGE_KEY = 'finance.sidebar.collapsed'

function readCollapsed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = useState(readCollapsed)

  function toggleCollapsed() {
    setCollapsed((current) => {
      const next = !current
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
      } catch {
        // Ignore storage failures; the rail still toggles for this visit.
      }
      return next
    })
  }

  return { collapsed, toggleCollapsed }
}
