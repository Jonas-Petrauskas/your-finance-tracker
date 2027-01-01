import { CheckIcon } from './icons'

type Props<T extends string> = {
  value: T
  options: Array<{ value: T; label: string }>
  onChoose: (value: T) => void
}

/** Plain choices for a `PickerRow`. */
export function OptionMenu<T extends string>({
  value,
  options,
  onChoose,
}: Props<T>) {
  return (
    <div className="picker-options">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          data-option
          className="picker-option"
          aria-pressed={option.value === value}
          onClick={() => onChoose(option.value)}
        >
          <span>{option.label}</span>
          {option.value === value ? <CheckIcon /> : null}
        </button>
      ))}
    </div>
  )
}
