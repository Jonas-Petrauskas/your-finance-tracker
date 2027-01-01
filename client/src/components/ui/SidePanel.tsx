import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useSidePanel } from '../../hooks/useSidePanel'

type Props = {
  open: boolean
  /** Name read out when the panel opens. */
  label: string
  onClose: () => void
  /** On phone, only as tall as its content. */
  fit?: boolean
  children: ReactNode
}

/**
 * Dialog that slides in from the right, and up from the bottom on phone. Mark
 * the part that can be pulled down with `data-panel-drag`, and the first field
 * with `data-autofocus`.
 */
export function SidePanel({
  open,
  label,
  onClose,
  fit = false,
  children,
}: Props) {
  const { t } = useTranslation()
  const { mounted, panelRef, panelHandlers } = useSidePanel(open, onClose)

  if (!mounted) return null

  return createPortal(
    <div className={`side-panel-layer${open ? '' : ' is-closing'}`} inert={!open}>
      <button
        type="button"
        className="side-panel-scrim"
        aria-label={t('common.close')}
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`side-panel${fit ? ' is-fit' : ''}`}
        {...panelHandlers}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
