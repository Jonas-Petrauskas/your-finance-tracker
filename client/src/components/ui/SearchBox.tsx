import type { ReactNode } from 'react'
import { useSearchBox } from '../../hooks/useSearchBox'
import { CloseIcon, SearchIcon } from './icons'

type Props = {
  open: boolean
  query: string
  placeholder: string
  /** What the field searches, for screen readers. */
  label: string
  openLabel: string
  closeLabel: string
  onOpen: () => void
  onClose: () => void
  onQuery: (value: string) => void
  /** Runs when the field gets focus, before anything is typed. */
  onFocus?: () => void
  /** Results, shown while open. */
  children: ReactNode
}

/** Search field with a results panel. An icon until opened on phone. */
export function SearchBox({
  open,
  query,
  placeholder,
  label,
  openLabel,
  closeLabel,
  onOpen,
  onClose,
  onQuery,
  onFocus,
  children,
}: Props) {
  const {
    rootRef,
    inputRef,
    openButtonRef,
    openAndFocus,
    closeAndReturnFocus,
    onKeyDown,
    onBlur,
    onSubmit,
  } = useSearchBox({ open, onOpen, onClose })

  return (
    <div
      ref={rootRef}
      role="search"
      className={`search-box${open ? ' is-open' : ''}`}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <button
        ref={openButtonRef}
        type="button"
        onClick={openAndFocus}
        aria-label={openLabel}
        className="search-box-toggle search-box-open"
      >
        <SearchIcon className="search-box-icon" />
      </button>
      <form className="search-box-field" onSubmit={onSubmit}>
        <SearchIcon className="search-box-icon" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={onFocus}
          onClick={onOpen}
          onChange={(event) => {
            onQuery(event.target.value)
            onOpen()
          }}
          placeholder={placeholder}
          aria-label={label}
          aria-keyshortcuts="/"
          autoComplete="off"
          enterKeyHint="search"
        />
        <kbd aria-hidden="true">/</kbd>
      </form>
      <button
        type="button"
        onClick={closeAndReturnFocus}
        aria-label={closeLabel}
        className="search-box-toggle search-box-close"
      >
        <CloseIcon className="search-box-icon" />
      </button>
      {open ? children : null}
    </div>
  )
}
