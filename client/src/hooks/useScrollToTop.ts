import { useLayoutEffect } from 'react'

/** Opens a long page at its start when a link lower down led to it. */
export function useScrollToTop() {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [])
}
