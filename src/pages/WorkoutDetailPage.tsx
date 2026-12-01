import { useCallback, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { api } from '../api'
import { ExerciseCard } from '../components/ExerciseCard'
import { ExerciseForm } from '../components/ExerciseForm'
import { ErrorMessage, Loading } from '../components/Status'
import { Weight } from '../components/Weight'
import { useFetch } from '../hooks/useFetch'
import type { Exercise, ExerciseRequest } from '../types'
import { formatDate } from '../utils'

/**
 * /workouts/:id. useParams() reads ":id" from the URL.
 * Shows LIFTING STATE UP: ExerciseCard doesn't change data itself; it calls onToggle,
 * and THIS page talks to the API and reloads.
 */
export function WorkoutDetailPage() {
  const { id } = useParams()
  const workoutId = Number(id)
  const navigate = useNavigate()
  const [busyId, setBusyId] = useState<number | null>(null)

  const loadWorkout = useCallback((signal: AbortSignal) => api.getWorkout(workoutId, signal), [workoutId])
  const { data: workout, error, loading, reload } = useFetch(loadWorkout)

  async function handleToggle(exercise: Exercise) {
    setBusyId(exercise.id)
    try {
      await api.setExerciseCompleted(exercise.id, !exercise.completed)
      reload()
    } finally {
      setBusyId(null)
    }
  }

  async function handleDeleteExercise(exercise: Exercise) {
    if (!window.confirm(`Delete ${exercise.name}?`)) return
    setBusyId(exercise.id)
    try {
      await api.deleteExercise(exercise.id)
      reload()
    } finally {
      setBusyId(null)
    }
  }

  async function handleAddExercise(body: ExerciseRequest) {
    await api.addExercise(workoutId, body)
    reload()
  }

  async function handleDeleteWorkout() {
    if (!window.confirm('Delete this workout and all its exercises?')) return
    await api.deleteWorkout(workoutId)
    navigate('/workouts') // programmatic navigation
  }

  if (loading && !workout) return <Loading />
  if (error) return <ErrorMessage error={error} onRetry={reload} />
  if (!workout) return null

  const doneCount = workout.exercises.filter((e) => e.completed).length

  return (
    <section>
      <Link to="/workouts" className="muted">
        ← All workouts
      </Link>
      <div className="row-between">
        <h1>{workout.name}</h1>
        <button type="button" className="danger" onClick={handleDeleteWorkout}>
          Delete workout
        </button>
      </div>
      <p className="muted">
        {formatDate(workout.workoutDate)} · {doneCount}/{workout.exercises.length} done · total volume{' '}
        <Weight kg={workout.totalVolumeKg} />
      </p>
      {workout.notes && <p>📝 {workout.notes}</p>}

      <ul className="list">
        {workout.exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            busy={busyId === exercise.id}
            onToggle={handleToggle}
            onDelete={handleDeleteExercise}
          />
        ))}
      </ul>
      {workout.exercises.length === 0 && <p className="muted">No exercises yet.</p>}

      <ExerciseForm onSubmit={handleAddExercise} />
    </section>
  )
}
