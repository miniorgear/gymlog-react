import { useReducer, useState } from 'react'
import { Weight } from '../components/Weight'
import { initialSetTrackerState, setTrackerReducer, totalVolume } from './setTrackerReducer'

/*
 * LESSON 10 · useReducer
 *
 * When state has several related pieces and many ways to change, put ALL the update logic in
 * one reducer function. Components just `dispatch` what happened:
 *
 *   const [state, dispatch] = useReducer(reducer, initialState)
 *   dispatch({ type: 'set_added', reps: 5, weightKg: 100 })
 *
 * useState: a few independent values. useReducer: one object with rules about how it changes.
 */

export function L10Reducer() {
  const [state, dispatch] = useReducer(setTrackerReducer, initialSetTrackerState)
  // Local "draft" inputs are still fine as plain useState.
  const [reps, setReps] = useState(5)
  const [weightKg, setWeightKg] = useState(60)

  return (
    <div className="card form">
      <label>
        Exercise
        <input
          value={state.exercise}
          onChange={(e) => dispatch({ type: 'renamed', exercise: e.target.value })}
        />
      </label>
      <div className="row">
        <label>
          Reps
          <input type="number" min={1} value={reps} onChange={(e) => setReps(Number(e.target.value))} />
        </label>
        <label>
          Weight (kg)
          <input
            type="number"
            min={0}
            step={2.5}
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value))}
          />
        </label>
        <button
          type="button"
          onClick={() => dispatch({ type: 'set_added', id: crypto.randomUUID(), reps, weightKg })}
        >
          + Add set
        </button>
      </div>

      <ol>
        {state.sets.map((set) => (
          <li key={set.id}>
            {set.reps} × <Weight kg={set.weightKg} />{' '}
            <button
              type="button"
              className="link"
              onClick={() => dispatch({ type: 'set_removed', id: set.id })}
            >
              remove
            </button>
          </li>
        ))}
      </ol>
      <p>
        {state.exercise}: {state.sets.length} sets · volume <Weight kg={totalVolume(state)} />
      </p>
      <button type="button" className="link" onClick={() => dispatch({ type: 'reset' })}>
        Reset
      </button>
      <p className="muted">Current state object:</p>
      <pre className="log">{JSON.stringify(state, null, 2)}</pre>
    </div>
  )
}
