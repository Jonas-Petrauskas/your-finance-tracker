import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { flushSync } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useHomeSearch } from '../../../hooks/useHomeSearch'
import { HomeSearchResults } from './HomeSearchResults'
import { CloseIcon, SearchIcon } from './navIcons'

const PHONE_MQ = '(max-width: 767px)'

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches('input, textarea, select'))
  )
}

export function HomeSearch() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [used, setUsed] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const openRef = useRef<HTMLButtonElement>(null)
  const search = useHomeSearch(query, used)

  function show() {
    setUsed(true)
    setOpen(true)
  }

  function close() {
    setOpen(false)
    setQuery('')
  }

  function openAndFocus() {
    // The phone field is hidden until open, and iOS only shows the keyboard
    // when focus happens inside the tap itself.
    flushSync(show)
    inputRef.current?.focus()
  }

  function closeAndReturnFocus() {
    flushSync(close)
    if (window.matchMedia(PHONE_MQ).matches) openRef.current?.focus()
    else inputRef.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return
      }
      if (isTyping(event.target) || document.querySelector('[role="dialog"]')) {
        return
      }
      event.preventDefault()
      openAndFocus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) close()
    }
    document.addEventListener('pointerdown', onPointerDown)

    // On phone the results cover the page, so the page behind must not scroll.
    const phone = window.matchMedia(PHONE_MQ)
    const previousOverflow = document.body.style.overflow
    const lock = () => {
      document.body.style.overflow = phone.matches ? 'hidden' : previousOverflow
    }
    lock()
    phone.addEventListener('change', lock)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      phone.removeEventListener('change', lock)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  function resultLinks() {
    return Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>('.home-search-row') ?? [],
    )
  }

  function onKeyDown(event: KeyboardEvent) {
    if (!open) return
    if (event.key === 'Escape') {
      event.preventDefault()
      closeAndReturnFocus()
      return
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const links = resultLinks()
    if (links.length === 0) return
    event.preventDefault()
    const index = links.indexOf(document.activeElement as HTMLElement)
    const next = index + (event.key === 'ArrowDown' ? 1 : -1)
    if (next < 0) inputRef.current?.focus()
    else links[Math.min(next, links.length - 1)]?.focus()
  }

  function onBlur(event: FocusEvent) {
    const next = event.relatedTarget
    if (open && next instanceof Node && !rootRef.current?.contains(next)) close()
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (query.trim()) resultLinks()[0]?.click()
  }

  return (
    <div
      ref={rootRef}
      role="search"
      className={`home-search${open ? ' is-open' : ''}`}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <button
        ref={openRef}
        type="button"
        onClick={openAndFocus}
        aria-label={t('home.search.open')}
        className="home-search-toggle home-search-open"
      >
        <SearchIcon className="home-search-icon" />
      </button>
      <form className="home-search-field" onSubmit={onSubmit}>
        <SearchIcon className="home-search-icon" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setUsed(true)}
          onClick={show}
          onChange={(event) => {
            setQuery(event.target.value)
            show()
          }}
          placeholder={t('home.search.label')}
          aria-label={t('home.search.aria')}
          aria-keyshortcuts="/"
          autoComplete="off"
          enterKeyHint="search"
        />
        <kbd aria-hidden="true">/</kbd>
      </form>
      <button
        type="button"
        onClick={closeAndReturnFocus}
        aria-label={t('home.search.close')}
        className="home-search-toggle home-search-close"
      >
        <CloseIcon className="home-search-icon" />
      </button>
      {open ? (
        <HomeSearchResults
          query={query}
          results={search.results}
          currency={search.currency}
          loading={search.loading}
          error={search.error}
          onRetry={search.retry}
        />
      ) : null}
    </div>
  )
}
