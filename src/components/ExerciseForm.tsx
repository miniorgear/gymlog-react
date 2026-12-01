import { useState, type ChangeEvent, type FormEvent } from 'react'
import { ApiError } from '../api'
import { MUSCLE_GROUPS, type ExerciseRequest } from '../types'

/*
 * Same controlled-form idea as WorkoutForm, but with ONE state object for all fields
 * and ONE change handler that uses the input's `name` attribute.
 * Also shows field errors coming back from the Spring Boot validation (HTTP 400).
 */

const EMPTY: ExerciseRequest = { name: '', muscleGroup: 'CHEST', sets: 3, reps: 10, weightKg: 0 }

export function ExerciseForm({ onSubmit }: { onSubmit: (body: ExerciseRequest) => Promise<void> }) {
  const [form, setForm] = useState<ExerciseRequest>(EMPTY)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = event.target
    // Never mutate state (form.sets = 5). Always create a NEW object with the spread operator.
    setForm((previous) => ({ ...previous, [name]: type === 'number' ? Number(value) : value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setFieldErrors({})
    try {
      await onSubmit(form)
      setForm(EMPTY)
    } catch (err) {
      setFieldErrors(
        err instanceof ApiError && Object.keys(err.fieldErrors).length > 0
          ? err.fieldErrors
          : { form: (err as Error).message },
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h3>Add exercise</h3>
      <label>
        Exercise
        <input name="name" value={form.name} onChange={handleChange} placeholder="Squat" />
        {fieldErrors.name && <small className="error">{fieldErrors.name}</small>}
      </label>
      <label>
        Muscle group
        <select name="muscleGroup" value={form.muscleGroup} onChange={handleChange}>
          {MUSCLE_GROUPS.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
      </label>
      <div className="row">
        <label>
          Sets
          <input name="sets" type="number" min={1} value={form.sets} onChange={handleChange} />
          {fieldErrors.sets && <small className="error">{fieldErrors.sets}</small>}
        </label>
        <label>
          Reps
          <input name="reps" type="number" min={1} value={form.reps} onChange={handleChange} />
          {fieldErrors.reps && <small className="error">{fieldErrors.reps}</small>}
        </label>
        <label>
          Weight (kg)
          <input
            name="weightKg"
            type="number"
            min={0}
            step={0.5}
            value={form.weightKg}
            onChange={handleChange}
          />
          {fieldErrors.weightKg && <small className="error">{fieldErrors.weightKg}</small>}
        </label>
      </div>
      {fieldErrors.form && <p className="error">{fieldErrors.form}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding…' : 'Add exercise'}
      </button>
    </form>
  )
}
