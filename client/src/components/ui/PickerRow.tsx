import type { ReactNode } from 'react'
import { usePickerMenu } from '../../hooks/usePickerMenu'
import { ChevronIcon } from './icons'

type Props = {
  label: string
  value: string
  icon: ReactNode
  /** The menu. Call `close` once something is chosen. */
  children: (close: () => void) => ReactNode
}

/** Form row with its value on the right that opens a menu underneath. */
export function PickerRow({ label, value, icon, children }: Props) {
  const { open, toggle, close, rootRef, buttonRef, menuRef, onKeyDown, onBlur } =
    usePickerMenu()

  return (
    <div ref={rootRef} onKeyDown={onKeyDown} onBlur={onBlur}>
      <button
        ref={buttonRef}
        type="button"
        className="picker-row"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
      >
        <span className="picker-row-label">{label}</span>
        {icon}
        <span className="picker-row-value">{value}</span>
        <ChevronIcon className="picker-row-chevron" />
      </button>
      {open ? (
        <div
          ref={menuRef}
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          className="picker-menu"
        >
          {children(close)}
        </div>
      ) : null}
    </div>
  )
}
