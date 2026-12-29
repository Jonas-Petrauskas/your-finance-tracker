import { describe, expect, it } from 'vitest'
import { countUpValue } from './countUp'

const TIMING = { delayMs: 300, durationMs: 1000 }

describe('countUpValue', () => {
  it('waits at zero, then lands exactly on the target', () => {
    expect(countUpValue(2_900, 0, TIMING)).toBe(0)
    expect(countUpValue(2_900, 300, TIMING)).toBe(0)
    expect(countUpValue(2_900, 1_300, TIMING)).toBe(2_900)
    expect(countUpValue(2_900, 9_000, TIMING)).toBe(2_900)
  })

  it('only goes up on the way', () => {
    const values = [400, 600, 800, 1_000, 1_200].map((ms) =>
      countUpValue(2_900, ms, TIMING),
    )
    expect(values).toEqual([...values].sort((a, b) => a - b))
    expect(values[0]).toBeGreaterThan(0)
  })
})
