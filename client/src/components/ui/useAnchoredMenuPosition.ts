import { useLayoutEffect, useState, type RefObject } from 'react'

type MenuPosition = {
  top: number
  left: number
  width: number
}

type Options = {
  open: boolean
  anchorRef: RefObject<HTMLElement | null>
  menuRef: RefObject<HTMLElement | null>
  /** Remeasure when option count (or similar) changes. */
  contentKey?: string | number
}

const GAP = 6
const VIEWPORT_PADDING = 8

export function useAnchoredMenuPosition({
  open,
  anchorRef,
  menuRef,
  contentKey,
}: Options) {
  const [position, setPosition] = useState<MenuPosition | null>(null)

  useLayoutEffect(() => {
    if (!open || !anchorRef.current) {
      setPosition(null)
      return
    }

    function updatePosition() {
      const rect = anchorRef.current?.getBoundingClientRect()
      if (!rect) return

      const menuHeight = menuRef.current?.offsetHeight ?? 220
      const menuWidth = Math.max(
        menuRef.current?.offsetWidth ?? 0,
        rect.width,
      )
      const spaceBelow = window.innerHeight - rect.bottom
      const openUpward =
        spaceBelow < menuHeight + GAP + 8 && rect.top > spaceBelow

      let left = rect.left
      if (left + menuWidth > window.innerWidth - VIEWPORT_PADDING) {
        left = rect.right - menuWidth
      }
      left = Math.max(
        VIEWPORT_PADDING,
        Math.min(left, window.innerWidth - menuWidth - VIEWPORT_PADDING),
      )

      setPosition({
        top: openUpward ? rect.top - menuHeight - GAP : rect.bottom + GAP,
        left,
        width: menuWidth,
      })
    }

    updatePosition()
    const frame = window.requestAnimationFrame(updatePosition)
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [open, contentKey, anchorRef, menuRef])

  return position
}
