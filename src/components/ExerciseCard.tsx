import type { Exercise } from '../types'
import { Weight } from './Weight'

/*
 * A COMPONENT is a function that returns JSX (HTML-like markup).
 * PROPS are its inputs: read-only, passed by the parent like HTML attributes:
 *
 *   <ExerciseCard exercise={squat} onToggle={handleToggle} />
 *
 * Read: docs/01-components-and-props.md
 */

type ExerciseCardProps = {
  exercise: Exercise
  /** Optional callback props let the CHILD tell the PARENT something happened. */
  onToggle?: (exercise: Exercise) => void
  onDelete?: (exercise: Exercise) => void
  busy?: boolean
}

export function ExerciseCard({ exercise, onToggle, onDelete, busy = false }: ExerciseCardProps) {
  const { name, muscleGroup, sets, reps, weightKg, volumeKg, completed } = exercise

  return (
    // `className`, not `class`: JSX is JavaScript, and `class` is a reserved word.
    <li className={completed ? 'card exercise done' : 'card exercise'}>
      <div>
        <strong>{name}</strong> <span className="tag">{muscleGroup}</span>
        <div className="muted">
          {sets} × {reps}{' '}
          {weightKg > 0 ? (
            <>
              @ <Weight kg={weightKg} />
            </>
          ) : (
            '(body weight)'
          )}
          {volumeKg > 0 && (
            <>
              {' '}
              · volume <Weight kg={volumeKg} />
            </>
          )}
        </div>
      </div>

      <div className="actions">
        {onToggle && (
          <button type="button" disabled={busy} onClick={() => onToggle(exercise)}>
            {completed ? '✓ Done' : 'Mark done'}
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            className="danger"
            disabled={busy}
            onClick={() => onDelete(exercise)}
            aria-label={`Delete ${name}`}
          >
            ✕
          </button>
        )}
      </div>
    </li>
  )
}
