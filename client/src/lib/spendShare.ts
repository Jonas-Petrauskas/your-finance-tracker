export type SpendShare = {
  spentCents: number
  totalCents: number
  leftoverCents: number
  spentShare: number
  leftoverShare: number
}

export function spendShare(
  incomeCents: number,
  expenseCents: number,
): SpendShare {
  const spentCents = Math.max(0, expenseCents)
  const totalCents = Math.max(incomeCents, spentCents, 0)
  const leftoverCents = incomeCents - expenseCents
  if (totalCents === 0) {
    return {
      spentCents,
      totalCents,
      leftoverCents,
      spentShare: 0,
      leftoverShare: 0,
    }
  }

  const spentShare = spentCents / totalCents
  return {
    spentCents,
    totalCents,
    leftoverCents,
    spentShare,
    leftoverShare: Math.max(0, 1 - spentShare),
  }
}
