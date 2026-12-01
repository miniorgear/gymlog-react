import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { api } from '../api'
import { ErrorMessage, Loading } from '../components/Status'
import { Weight } from '../components/Weight'
import { WorkoutForm } from '../components/WorkoutForm'
import { useFetch } from '../hooks/useFetch'
import type { WorkoutRequest } from '../types'
import { formatDate } from '../utils'

const PAGE_SIZE = 5

/**
 * The list page shows the classic data-fetching trio: loading, error, data.
 * Read: docs/08-fetching-data.md
 */
export function WorkoutsPage() {
  const [page, setPage] = useState(0)

  // useCallback: keep the SAME function until `page` changes, so useFetch only refetches then.
  const loadWorkouts = useCallback((signal: AbortSignal) => api.listWorkouts(page, PAGE_SIZE, signal), [page])
  const { data, error, loading, reload } = useFetch(loadWorkouts)

  async function handleCreate(body: WorkoutRequest) {
    await api.createWorkout(body)
    setPage(0)
    reload()
  }

  return (
    <section>
      <h1>Workouts</h1>
      <WorkoutForm onSubmit={handleCreate} />

      {loading && !data && <Loading />}
      {error && <ErrorMessage error={error} onRetry={reload} />}

      {data && (
        <>
          {data.content.length === 0 ? (
            <p className="muted">No workouts yet. Add your first one above.</p>
          ) : (
            <ul className="list">
              {/* Every item in a list needs a stable, unique `key`, usually the database id. */}
              {data.content.map((workout) => (
                <li key={workout.id}>
                  <Link to={`/workouts/${workout.id}`} className="card row-between">
                    <span>
                      <strong>{workout.name}</strong>
                      <span className="muted"> · {formatDate(workout.workoutDate)}</span>
                    </span>
                    <span className="muted">
                      {workout.exerciseCount} exercises · <Weight kg={workout.totalVolumeKg} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="pager">
            <button type="button" disabled={page === 0 || loading} onClick={() => setPage((p) => p - 1)}>
              ← Newer
            </button>
            <span className="muted">
              Page {data.page + 1} of {Math.max(data.totalPages, 1)}
            </span>
            <button
              type="button"
              disabled={page + 1 >= data.totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
            >
              Older →
            </button>
          </div>
        </>
      )}
    </section>
  )
}
