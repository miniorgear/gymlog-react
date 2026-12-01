import { useState, type FormEvent } from 'react'
import type { WorkoutRequest } from '../types'

/*
 * A CONTROLLED FORM: React state is the "single source of truth" for every input.
 *   value={name}                        -> the input shows the state
 *   onChange={e => setName(...)}        -> typing updates the state
 * Read: docs/04-forms.md
 */

type WorkoutFormProps = {
  onSubmit: (body: WorkoutRequest) => Promise<void>
}

export function WorkoutForm({ onSubmit }: WorkoutFormProps) {
  const [name, setName] = useState('')
  const [workoutDate, setWorkoutDate] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // stop the browser's default "reload the page" form submit

    if (!name.trim()) {
      setError('Give the workout a name')
      return
    }

    setSubmitting(true)
    setError(null)
    try {
      await onSubmit({ name: name.trim(), workoutDate: workoutDate || undefined, notes: notes || undefined })
      setName('')
      setWorkoutDate('')
      setNotes('')
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h3>New workout</h3>
      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Leg day" />
      </label>
      <label>
        Date <span className="muted">(empty = today)</span>
        <input type="date" value={workoutDate} onChange={(e) => setWorkoutDate(e.target.value)} />
      </label>
      <label>
        Notes
        <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional" />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Saving…' : 'Add workout'}
      </button>
    </form>
  )
}
