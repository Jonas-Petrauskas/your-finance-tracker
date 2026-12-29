type Props = {
  className?: string
}

/** The app icon without its tile: the end of the w in the FineFlow name. */
export function BrandTick({ className }: Props) {
  return (
    <svg viewBox="4 18 88 88" className={className} aria-hidden="true">
      <path
        d="M12 88C20 82 22 66 32 66C42 66 40 94 50 94C58 94 64 72 84 30"
        fill="none"
        stroke="var(--flow)"
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
