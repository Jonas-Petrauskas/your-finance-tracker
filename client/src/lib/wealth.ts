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
