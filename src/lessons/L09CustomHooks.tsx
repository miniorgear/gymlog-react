import { useCallback, useState } from 'react'
import { api } from '../api'
import { ErrorMessage, Loading } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useLocalStorage } from '../hooks/useLocalStorage'

/*
 * LESSON 9 · Custom hooks (and fetching data properly)
 *
 * A custom hook is a function named useSomething that calls other hooks. It lets components
 * share LOGIC (not UI). This app has two, in src/hooks/:
 *   useLocalStorage -> useState that survives reloads
 *   useFetch        -> loading / error / data + cancelling stale requests
 *
 * Rules of hooks: only call hooks at the TOP LEVEL of a component or custom hook.
 * Never inside if/for/callbacks. React relies on the call ORDER being the same every render.
 */

export function L09CustomHooks() {
  const [note, setNote] = useLocalStorage('gymlog.lesson9.note', '')
  const [workoutId, setWorkoutId] = useState(1)

  const loadWorkout = useCallback((signal: AbortSignal) => api.getWorkout(workoutId, signal), [workoutId])
  const { data, error, loading, reload } = useFetch(loadWorkout)

  return (
    <>
      <div className="card form">
        <h4>useLocalStorage</h4>
        <label>
          Gym bag checklist
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Shoes, belt, chalk…"
          />
        </label>
        <p className="muted">Type something and reload the page. It's still here.</p>
      </div>

      <div className="card">
        <h4>useFetch</h4>
        <div className="row">
          {[1, 2, 3, 999].map((id) => (
            <button key={id} type="button" disabled={id === workoutId} onClick={() => setWorkoutId(id)}>
              Workout {id}
            </button>
          ))}
          <button type="button" className="link" onClick={reload}>
            reload
          </button>
        </div>
        {loading && <Loading />}
        {error && <ErrorMessage error={error} />}
        {data && !loading && (
          <p>
            <strong>{data.name}</strong> · {data.exercises.length} exercises
          </p>
        )}
        <p className="muted">
          Click the buttons quickly, one after another. Every click changes <code>workoutId</code>, so the
          effect's cleanup aborts the previous request. Only the LAST response is shown. Open DevTools →
          Network to see the cancelled requests (real API mode). Workout 999 shows the error state.
        </p>
      </div>
    </>
  )
}
