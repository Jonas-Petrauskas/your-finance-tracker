import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const MAIN_CLASS = 'landing-button is-main'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { main?: boolean }

/** Passes extra props on, because Clerk adds its own click handler. */
export function LandingButton({ main = false, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={main ? MAIN_CLASS : 'landing-button'}
    />
  )
}

export function LandingButtonLink({
  to,
  children,
}: {
  to: string
  children: ReactNode
}) {
  return (
    <Link to={to} className={MAIN_CLASS}>
      {children}
    </Link>
  )
}
