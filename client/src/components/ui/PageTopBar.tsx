import type { ReactNode } from 'react'

type Props = {
  title: string
  /** Shows the line under the bar. */
  scrolled: boolean
  search?: ReactNode
  /** Hidden on phone, where the action sits in the bottom navigation. */
  action?: ReactNode
}

/** Sticky page header: title, search, and one action in a row. */
export function PageTopBar({ title, scrolled, search, action }: Props) {
  return (
    <header className={`page-bar${scrolled ? ' is-scrolled' : ''}`}>
      <h1 className="page-bar-title display">{title}</h1>
      {search}
      {action ? <div className="page-bar-action">{action}</div> : null}
    </header>
  )
}
