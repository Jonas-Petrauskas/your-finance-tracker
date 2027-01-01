import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { CheckIcon, ChevronIcon } from './icons'
import { useAnchoredMenuPosition } from './useAnchoredMenuPosition'

export type SelectOption<T extends string> = {
  value: T
  label: string
  /** Optional symbol shown beside the option label in the menu. */
  symbol?: string
}

type Props<T extends string> = {
  value: T
  options: SelectOption<T>[]
  onChange: (value: T) => void
  label?: string
  disabled?: boolean
  showCheck?: boolean
  compact?: boolean
}

const fieldTriggerClass =
  'flex w-full items-center rounded-[9px] border bg-[var(--panel-raised)] text-left text-[15px] font-medium leading-[21px] text-[var(--ink)] outline-none focus:border-[var(--brand)] disabled:opacity-50'

export function SelectMenu<T extends string>({
  value,
  options,
  onChange,
  label,
  disabled = false,
  showCheck = true,
  compact = false,
}: Props<T>) {
  const buttonId = useId()
  const listboxId = `${buttonId}-listbox`
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((option) => option.value === value),
    ),
  )

  const selected = options.find((option) => option.value === value) ?? options[0]
  const position = useAnchoredMenuPosition({
    open,
    anchorRef: buttonRef,
    menuRef,
    contentKey: options.length,
  })

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node
      if (
        rootRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return
      }
      setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    menuRef.current?.focus()
  }, [open])

  function openMenu() {
    const index = options.findIndex((option) => option.value === value)
    setActiveIndex(index >= 0 ? index : 0)
    setOpen(true)
  }

  function selectValue(next: T) {
    onChange(next)
    setOpen(false)
    buttonRef.current?.focus()
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return

    if (
      event.key === 'ArrowDown' ||
      event.key === 'Enter' ||
      event.key === ' '
    ) {
      event.preventDefault()
      openMenu()
      return
    }

    if (event.key === 'Escape') setOpen(false)
  }

  function onListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      buttonRef.current?.focus()
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % options.length)
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (index - 1 + options.length) % options.length)
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      const option = options[activeIndex]
      if (option) selectValue(option.value)
    }
  }

  const triggerClass = `${fieldTriggerClass} ${
    compact ? 'gap-1.5 px-2.5 py-1.5' : 'justify-between gap-3 px-3 py-[11px]'
  } ${open ? 'border-[var(--brand)]' : 'border-[var(--line)]'}`

  return (
    <div ref={rootRef} className="relative grid grid-cols-1 gap-1.5 text-sm">
      {label ? (
        <span
          id={`${buttonId}-label`}
          className="text-[13px] font-bold leading-[19px] text-[var(--ink)]"
        >
          {label}
        </span>
      ) : null}

      <button
        ref={buttonRef}
        type="button"
        id={buttonId}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={label ? `${buttonId}-label` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onTriggerKeyDown}
        className={triggerClass}
      >
        <span className="min-w-0 truncate">{selected?.label}</span>
        <span
          className={`shrink-0 text-[var(--muted)] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          <ChevronIcon />
        </span>
      </button>

      {open && position
        ? createPortal(
            <ul
              ref={menuRef}
              id={listboxId}
              role="listbox"
              tabIndex={-1}
              aria-labelledby={label ? `${buttonId}-label` : buttonId}
              onKeyDown={onListKeyDown}
              style={{
                top: position.top,
                left: position.left,
                width: position.width,
              }}
              className="fixed z-[60] flex max-h-64 flex-col overflow-auto rounded-[10px] border border-[var(--line)] bg-[var(--panel)] outline-none"
            >
              {options.map((option, index) => {
                const isSelected = option.value === value
                const isActive = index === activeIndex
                return (
                  <li key={option.value} role="presentation" className="w-full">
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectValue(option.value)}
                      className={`flex w-full items-center justify-between gap-2 text-left outline-none ${
                        compact
                          ? 'px-3 py-2 text-[13px] font-semibold leading-[19px]'
                          : 'px-3 py-2.5 text-sm font-medium'
                      } ${
                        isSelected
                          ? 'bg-[var(--panel-raised)] text-[var(--brand)]'
                          : isActive
                            ? 'bg-[var(--panel)] text-[var(--ink)]'
                            : 'text-[var(--ink)]'
                      }`}
                    >
                      <span className="min-w-0 truncate">{option.label}</span>
                      {option.symbol ? (
                        <span className="shrink-0 tabular-nums text-[var(--muted)]">
                          {option.symbol}
                        </span>
                      ) : showCheck && isSelected ? (
                        <CheckIcon />
                      ) : null}
                    </button>
                  </li>
                )
              })}
            </ul>,
            document.body,
          )
        : null}
    </div>
  )
}
