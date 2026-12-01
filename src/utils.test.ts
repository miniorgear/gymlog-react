import { describe, expect, it } from 'vitest'
import { formatWeight } from './utils'

// LEVEL 1 TEST: a pure function. Input in, output out. No React at all.
describe('formatWeight', () => {
  it('shows kilograms as-is', () => {
    expect(formatWeight(100, 'kg')).toBe('100 kg')
  })

  it('converts to pounds with one decimal', () => {
    expect(formatWeight(100, 'lb')).toBe('220.5 lb')
  })
})
