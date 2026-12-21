type LabelOption = {
  id: string
  name: string
}

type Props = {
  label: string
  optionalLabel: string
  placeholder: string
  value: string
  labels: LabelOption[]
  onChange: (value: string) => void
  className: string
}

export function LabelField({
  label,
  optionalLabel,
  placeholder,
  value,
  labels,
  onChange,
  className,
}: Props) {
  return (
    <div className="flex flex-col gap-[8px]">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] font-bold leading-[19px] text-[var(--ink)]">
          {label}
        </span>
        <span className="text-[13px] leading-[18px] text-[var(--muted)]">
          {optionalLabel}
        </span>
      </div>
      {labels.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {labels.map((item) => {
            const selected = value.trim().toLowerCase() === item.name.toLowerCase()
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange(selected ? '' : item.name)}
                className={
                  selected
                    ? 'min-h-11 rounded-[10px] bg-[var(--panel-raised)] px-3 text-[13px] font-bold text-[var(--brand)]'
                    : 'min-h-11 rounded-[10px] border border-[var(--line)] px-3 text-[13px] font-semibold text-[var(--muted)]'
                }
              >
                {item.name}
              </button>
            )
          })}
        </div>
      ) : null}
      <input
        className={className}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}
