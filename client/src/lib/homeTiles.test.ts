import { describe, expect, it } from 'vitest'
import type { HomePulseSnapshot } from './homePulse'
import { homeTiles } from './homeTiles'
import type { Transaction } from './types'

const pulse = {
  year: 2026,
  month: 12,
  unpaidSoon: [{ id: 'b', name: 'Internet', amountCents: 3500, billingDay: 20 }],
} as unknown as HomePulseSnapshot

function tx(name: string, occurredOn: number): Transaction {
  return {
    id: name,
    monthId: 'm',
    kind: 'EXPENSE',
    name,
    amountCents: 4200,
    category: 'FOOD',
    occurredOn,
    notes: null,
    label: null,
  }
}

const base = { pulse, currency: 'EUR', items: [], transactions: [] }

describe('homeTiles', () => {
  it('says whether the next bill is ahead or past due', () => {
    const [ahead] = homeTiles({ ...base, today: new Date(2026, 11, 20) })
    const [late] = homeTiles({ ...base, today: new Date(2026, 11, 21) })
    expect(ahead).toMatchObject({
      name: 'Internet',
      hint: 'Due Dec 20, already counted',
      to: '/months/2026/12?tab=scheduled',
    })
    expect(late.hint).toBe('Was due Dec 20, already counted')
  })

  it('shows the newest transaction, signed', () => {
    const tile = homeTiles({
      ...base,
      transactions: [tx('Cinema', 9), tx('Groceries', 24)],
    })[1]
    expect(tile).toMatchObject({ name: 'Groceries', hint: 'Dec 24', amount: '-€42.00' })
  })

  it('falls back without an amount when there is nothing to show', () => {
    const tiles = homeTiles({ ...base, pulse: { ...pulse, unpaidSoon: [] } })
    expect(tiles.map((tile) => tile.amount)).toEqual([undefined, undefined])
    expect(tiles[1].name).toBe('No spends yet')
  })
})
