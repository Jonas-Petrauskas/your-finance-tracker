type IconProps = {
  className?: string
}

function NavIcon({
  path,
  strokeWidth = 1.8,
  className = 'size-[18px] shrink-0',
}: IconProps & { path: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d={path} />
    </svg>
  )
}

export function HomeNavIcon(props: IconProps) {
  return (
    <NavIcon
      {...props}
      path="M4 11l8-7 8 7v9h-5v-6H9v6H4z"
    />
  )
}

export function ScheduledNavIcon(props: IconProps) {
  return (
    <NavIcon
      {...props}
      path="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"
    />
  )
}

export function TransactionsNavIcon(props: IconProps) {
  return (
    <NavIcon
      {...props}
      path="M7 4v15M3.5 15.5 7 19l3.5-3.5M17 20V5M13.5 8.5 17 5l3.5 3.5"
    />
  )
}

export function BudgetsNavIcon(props: IconProps) {
  return (
    <NavIcon
      {...props}
      path="M11 4a8.5 8.5 0 1 0 9 9h-9zM15 3.5A8.5 8.5 0 0 1 20.5 9H15z"
    />
  )
}

export function WealthNavIcon(props: IconProps) {
  return (
    <NavIcon
      {...props}
      path="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7a2 2 0 0 1 2-2h10M16 13.5h.01"
    />
  )
}

export function GoalsNavIcon(props: IconProps) {
  return (
    <NavIcon
      {...props}
      path="M6 21V4h12l-2.5 4 2.5 4H6"
    />
  )
}

export function SettingsNavIcon(props: IconProps) {
  return (
    <NavIcon
      {...props}
      path="M4 8h9M17 8h3M4 16h3M11 16h9M13 8a2 2 0 1 0 4 0 2 2 0 0 0-4 0M7 16a2 2 0 1 0 4 0 2 2 0 0 0-4 0"
    />
  )
}

export function MoreNavIcon(props: IconProps) {
  return (
    <NavIcon
      {...props}
      strokeWidth={3.2}
      path="M5 12h.01M12 12h.01M19 12h.01"
    />
  )
}
