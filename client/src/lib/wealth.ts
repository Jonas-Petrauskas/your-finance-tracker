export function computeNetWorthCents(bankBalanceCents: number): number {
  return bankBalanceCents
}

export function computeProjectedCents(params: {
  bankBalanceCents: number
  leftCents: number
}): number {
  return params.bankBalanceCents + params.leftCents
}
