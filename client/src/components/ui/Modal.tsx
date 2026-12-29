import { useEffect, useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useDialogDismiss } from '../../hooks/useDialogDismiss'

type Props = {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function Modal({ open, onClose, children }: Props) {
  const { t } = useTranslation()
  const fallbackTitleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  useDialogDismiss(open, onClose)

  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!open || !panel) return
    const heading = panel.querySelector('h1, h2')
    if (heading && !heading.id) heading.id = fallbackTitleId
    panel.setAttribute('aria-labelledby', heading?.id ?? fallbackTitleId)
  }, [open, fallbackTitleId])

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const preferred = panelRef.current?.querySelector<HTMLElement>(
      'input[autofocus], textarea[autofocus], select[autofocus], [data-autofocus], input[inputmode="decimal"]',
    )
    ;(preferred ?? panelRef.current)?.focus()

    return () => previouslyFocused?.focus?.()
  }, [open])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-[#0b0c0b]/70"
        aria-label={t('common.cancel')}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className="relative z-10 max-h-[min(90svh,44rem)] w-full max-w-[510px] overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--panel)] outline-none"
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
