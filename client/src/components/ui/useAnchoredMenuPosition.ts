import { useLayoutEffect, useState, type RefObject } from 'react'

export type MenuPosition = {
  top: number
  left: number
  width: number
}

type Options = {
  open: boolean
  anchorRef: RefObject<HTMLElement | null>
  menuRef: RefObject<HTMLElement | null>
  /** Prefer pinning the menu to the anchor's right edge (header chips). */
  alignEnd?: boolean
  minWidth?: number
  gap?: number
  viewportPadding?: number
  /** Remeasure when option count (or similar) changes. */
  contentKey?: string | number
}

export function useAnchoredMenuPosition({
  open,
  anchorRef,
  menuRef,
  alignEnd = false,
  minWidth,
  gap = 6,
  viewportPadding = 8,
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
        minWidth ?? rect.width,
        rect.width,
      )
      const spaceBelow = window.innerHeight - rect.bottom
      const openUpward =
        spaceBelow < menuHeight + gap + 8 && rect.top > spaceBelow

      let left = alignEnd ? rect.right - menuWidth : rect.left
      if (!alignEnd && left + menuWidth > window.innerWidth - viewportPadding) {
        left = rect.right - menuWidth
      }
      left = Math.max(
        viewportPadding,
        Math.min(left, window.innerWidth - menuWidth - viewportPadding),
      )

      setPosition({
        top: openUpward ? rect.top - menuHeight - gap : rect.bottom + gap,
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
  }, [
    open,
    alignEnd,
    minWidth,
    gap,
    viewportPadding,
    contentKey,
    anchorRef,
    menuRef,
  ])

  return position
}
