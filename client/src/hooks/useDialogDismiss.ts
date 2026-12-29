import { useEffect, useRef } from 'react'
import { useBodyScrollLock } from './useBodyScrollLock'

/** While open, Escape closes the dialog and the page behind does not scroll. */
export function useDialogDismiss(open: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCloseRef.current()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])
}
