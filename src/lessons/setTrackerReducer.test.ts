import { describe, expect, it } from 'vitest'
import { initialSetTrackerState, setTrackerReducer, totalVolume } from './setTrackerReducer'

// Reducers are pure functions, the easiest thing in React to test.
describe('setTrackerReducer', () => {
  it('adds and removes sets without mutating the old state', () => {
    const afterAdd = setTrackerReducer(initialSetTrackerState, {
      type: 'set_added',
      id: 'a',
      reps: 5,
      weightKg: 100,
    })

    expect(afterAdd.sets).toEqual([{ id: 'a', reps: 5, weightKg: 100 }])
    expect(initialSetTrackerState.sets).toEqual([]) // the original is untouched
    expect(totalVolume(afterAdd)).toBe(500)

    const afterRemove = setTrackerReducer(afterAdd, { type: 'set_removed', id: 'a' })
    expect(afterRemove.sets).toEqual([])
  })
})
