import { useEffect } from 'react'

// Counted, because a dialog can open over another and close in either order.
let locks = 0
let previous = ''

function lock() {
  if (locks === 0) {
    previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  locks += 1
}

function unlock() {
  locks -= 1
  if (locks === 0) document.body.style.overflow = previous
}

/** Stops the page behind from scrolling, optionally only while `media` matches. */
export function useBodyScrollLock(active: boolean, media = 'all') {
  useEffect(() => {
    if (!active) return
    const query = window.matchMedia(media)
    let locked = false
    const apply = () => {
      if (query.matches === locked) return
      locked = query.matches
      if (locked) lock()
      else unlock()
    }
    apply()
    query.addEventListener('change', apply)
    return () => {
      query.removeEventListener('change', apply)
      if (locked) unlock()
    }
  }, [active, media])
}
