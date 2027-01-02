import { describe, expect, it } from 'vitest'
import { cameraDistance, positionFromCentres, storyAt } from './timeline'

describe('storyAt', () => {
  it('opens with a finished vase and its listing cards', () => {
    expect(storyAt(0)).toEqual({ sizes: 0, cards: 1, packing: 0, printed: 1, printing: 0 })
  })

  it('prints the vase again during step 1', () => {
    expect(storyAt(0.42).printed).toBe(0)
    expect(storyAt(1)).toMatchObject({ cards: 0, sizes: 0, printing: 1 })
    expect(storyAt(1.3).printed).toBe(1)
  })

  it('shows sizes, then cards, then the packed box', () => {
    expect(storyAt(2)).toMatchObject({ sizes: 1, cards: 0, packing: 0 })
    expect(storyAt(3)).toMatchObject({ sizes: 0, cards: 1, packing: 0 })
    expect(storyAt(4)).toMatchObject({ sizes: 0, cards: 0, packing: 1 })
  })
})

describe('positionFromCentres', () => {
  it('stays on the hero until it passes the line', () => {
    expect(positionFromCentres([500, 1000, 1500], 400)).toBe(0)
  })

  it('moves evenly between two parts', () => {
    expect(positionFromCentres([-100, 300, 700], 100)).toBe(0.5)
    expect(positionFromCentres([-500, -100, 300], 100)).toBe(1.5)
  })

  it('stops on the last step', () => {
    expect(positionFromCentres([-900, -500, -100], 100)).toBe(2)
  })
})

describe('cameraDistance', () => {
  it('moves back on narrow screens', () => {
    expect(cameraDistance(storyAt(2), 0.7)).toBeGreaterThan(cameraDistance(storyAt(2), 1.6))
  })
})
