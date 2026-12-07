import { describe, expect, it } from 'vitest'
import { validateGoalInput } from './validators.js'

describe('validateGoalInput', () => {
  it('trims name and accepts a positive target', () => {
    expect(validateGoalInput({ name: '  Emergency  ', targetCents: 100_000 })).toEqual({
      name: 'Emergency',
      targetCents: 100_000,
    })
  })

  it('rejects empty names and invalid targets', () => {
    expect(() => validateGoalInput({ name: '  ', targetCents: 100 })).toThrow(
      /Name is required/,
    )
    expect(() => validateGoalInput({ name: 'Trip', targetCents: 0 })).toThrow(
      /positive integer/,
    )
    expect(() => validateGoalInput({ name: 'Trip', targetCents: 10.5 })).toThrow(
      /positive integer/,
    )
  })
})
