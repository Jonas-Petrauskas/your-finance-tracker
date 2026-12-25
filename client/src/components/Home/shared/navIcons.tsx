type IconProps = {
  className?: string
}

function iconClass(className?: string) {
  return className ?? 'size-[18px] shrink-0'
}

export function HomeNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <path
        d="M3.5 8.6 10 3.5l6.5 5.1V16a1 1 0 0 1-1 1h-3.4v-4.2H7.9V17H4.5a1 1 0 0 1-1-1V8.6Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function OverviewNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <rect x="3.2" y="3.2" width="5.6" height="5.6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="11.2" y="3.2" width="5.6" height="5.6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="3.2" y="11.2" width="5.6" height="5.6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="11.2" y="11.2" width="5.6" height="5.6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function ScheduledNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <rect x="3.2" y="4.4" width="13.6" height="12.2" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.2 8h13.6M7 3.2v2.6M13 3.2v2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function TransactionsNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <path d="M4 6.2h12M4 10h12M4 13.8h8.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function BudgetsNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <path d="M4 15.5V9.2M10 15.5V4.5M16 15.5v-4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function WealthNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <rect x="3.2" y="6.2" width="13.6" height="9.4" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6.2 6.2V5.1A1.6 1.6 0 0 1 7.8 3.5h4.4A1.6 1.6 0 0 1 13.8 5.1v1.1" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function GoalsNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <circle cx="10" cy="10" r="6.4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function SettingsNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <circle cx="10" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10 3.4v1.5M10 15.1v1.5M3.4 10h1.5M15.1 10h1.5M5.3 5.3l1.1 1.1M13.6 13.6l1.1 1.1M14.7 5.3l-1.1 1.1M6.4 13.6l-1.1 1.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function MoreNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <circle cx="5" cy="10" r="1.2" fill="currentColor" />
      <circle cx="10" cy="10" r="1.2" fill="currentColor" />
      <circle cx="15" cy="10" r="1.2" fill="currentColor" />
    </svg>
  )
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <path d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM13 13l3.8 3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={iconClass(className)} aria-hidden>
      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}
