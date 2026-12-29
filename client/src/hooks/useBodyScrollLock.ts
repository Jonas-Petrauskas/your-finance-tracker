import { useEffect } from 'react'

/** Stops the page behind from scrolling, optionally only while `media` matches. */
export function useBodyScrollLock(active: boolean, media = 'all') {
  useEffect(() => {
    if (!active) return
    const query = window.matchMedia(media)
    const previous = document.body.style.overflow
    const apply = () => {
      document.body.style.overflow = query.matches ? 'hidden' : previous
    }
    apply()
    query.addEventListener('change', apply)
    return () => {
      query.removeEventListener('change', apply)
      document.body.style.overflow = previous
    }
  }, [active, media])
}
