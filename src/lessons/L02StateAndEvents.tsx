import { useState } from 'react'

/*
 * LESSON 2 · State and events
 *
 * - useState gives a component MEMORY: const [value, setValue] = useState(initial)
 * - Calling setValue schedules a RE-RENDER: React calls your function again with the new value.
 * - Normal variables reset on every render. State survives.
 * - Never mutate state. Create new values: setList([...list, item]), not list.push(item).
 */

export function L02StateAndEvents() {
  const [reps, setReps] = useState(0)
  const [log, setLog] = useState<string[]>([])
  let notState = 0 // resets to 0 on every render, so the button below "does nothing"

  function addThreeBroken() {
    // `reps` is a snapshot of THIS render. All three calls compute the same value: reps + 1.
    setReps(reps + 1)
    setReps(reps + 1)
    setReps(reps + 1)
  }

  function addThreeCorrect() {
    // An UPDATER FUNCTION receives the latest value, so the calls stack up.
    setReps((r) => r + 1)
    setReps((r) => r + 1)
    setReps((r) => r + 1)
  }

  function logSet() {
    // New array via spread: React sees a different object and re-renders.
    setLog((previous) => [...previous, `Set ${previous.length + 1}: ${reps} reps`])
    setReps(0)
  }

  return (
    <>
      <div className="card">
        <h4>Rep counter</h4>
        <p className="big">{reps}</p>
        <div className="row">
          <button type="button" onClick={() => setReps(reps + 1)}>
            +1
          </button>
          <button type="button" onClick={addThreeBroken}>
            +3 (broken)
          </button>
          <button type="button" onClick={addThreeCorrect}>
            +3 (updater fn)
          </button>
          <button type="button" onClick={logSet} disabled={reps === 0}>
            Log set
          </button>
          <button
            type="button"
            onClick={() => {
              // eslint-disable-next-line react/immutability -- deliberately wrong, to show why we need state
              notState++
              console.log('notState =', notState)
            }}
          >
            +1 to a normal variable (see console)
          </button>
        </div>
      </div>

      <div className="card">
        <h4>Logged sets</h4>
        {log.length === 0 ? (
          <p className="muted">None yet</p>
        ) : (
          <ol>
            {log.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        )}
        <button type="button" className="link" onClick={() => setLog([])}>
          Clear
        </button>
      </div>
    </>
  )
}
