import { describe, expect, it } from 'vitest'
import { LANDING_EXAMPLE, LANDING_FACTS } from './landingExample'

describe('LANDING_FACTS', () => {
  it('shows amounts that add up and match the stream', () => {
    const amounts = Object.fromEntries(
      LANDING_FACTS.map(({ id, amountCents }) => [id, amountCents]),
    )
    expect(amounts.in - amounts.out).toBe(amounts.left)
    expect(amounts.in).toBe(LANDING_EXAMPLE.incomeCents)
    expect(amounts.out).toBe(LANDING_EXAMPLE.expenseCents)
  })
})
