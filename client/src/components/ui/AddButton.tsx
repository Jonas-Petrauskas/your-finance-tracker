import { PlusIcon } from './icons'

type Props = {
  label: string
  /** Leave out to show the button disabled. */
  onClick?: () => void
  /** Show only the plus. The label stays for screen readers. */
  iconOnly?: boolean
  /** Placement only, such as size and position. */
  className?: string
}

/** The green main action. */
export function AddButton({
  label,
  onClick,
  iconOnly = false,
  className = '',
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      aria-label={iconOnly ? label : undefined}
      className={`add-button ${className}`}
    >
      <PlusIcon className="add-button-icon" />
      {iconOnly ? null : <span className="add-button-label">{label}</span>}
    </button>
  )
}
