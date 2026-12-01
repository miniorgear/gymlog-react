import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useLocalStorage } from './useLocalStorage'

// Custom hooks are tested with renderHook(): it renders a tiny invisible component.
describe('useLocalStorage', () => {
  it('starts with the initial value and persists updates', () => {
    const { result } = renderHook(() => useLocalStorage('unit', 'kg'))
    expect(result.current[0]).toBe('kg')

    // State updates in tests must be wrapped in act() so React finishes re-rendering.
    act(() => result.current[1]('lb'))

    expect(result.current[0]).toBe('lb')
    expect(localStorage.getItem('unit')).toBe('"lb"')
  })

  it('reads an existing value', () => {
    localStorage.setItem('unit', '"lb"')
    const { result } = renderHook(() => useLocalStorage('unit', 'kg'))
    expect(result.current[0]).toBe('lb')
  })
})
