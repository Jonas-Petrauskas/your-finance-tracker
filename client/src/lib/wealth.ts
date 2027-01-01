export function computeNetWorthCents(
  bankBalanceCents: number,
  savingsCents = 0,
): number {
  return bankBalanceCents + savingsCents
}

export function computeProjectedCents(params: {
  bankBalanceCents: number
  savingsCents?: number
  leftCents: number
}): number {
  return (
    params.bankBalanceCents +
    (params.savingsCents ?? 0) +
    params.leftCents
  )
}

/** How much of a target the money on hand covers, 0 to 100. */
export function coveredPct(availableCents: number, targetCents: number) {
  return Math.min(
    100,
    Math.round((availableCents / Math.max(targetCents, 1)) * 100),
  )
}
