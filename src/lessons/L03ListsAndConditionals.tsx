import { useState } from 'react'
import { MUSCLE_GROUPS, type MuscleGroup } from '../types'

/*
 * LESSON 3 · Rendering lists and conditional rendering
 *
 * - Lists: array.map(item => <li key={item.id}>...</li>)
 * - `key` tells React which item is which between renders. Use a stable id.
 *   Using the array index breaks when items are reordered or removed (try it below).
 * - Conditionals: {cond && <X/>}, {cond ? <A/> : <B/>}, or an early `return`.
 */

type Item = { id: number; name: string; group: MuscleGroup }

const INITIAL: Item[] = [
  { id: 1, name: 'Squat', group: 'LEGS' },
  { id: 2, name: 'Bench Press', group: 'CHEST' },
  { id: 3, name: 'Deadlift', group: 'BACK' },
  { id: 4, name: 'Lunge', group: 'LEGS' },
]

export function L03ListsAndConditionals() {
  const [items, setItems] = useState(INITIAL)
  const [filter, setFilter] = useState<MuscleGroup | 'ALL'>('ALL')
  const [useIndexAsKey, setUseIndexAsKey] = useState(false)

  const visible = filter === 'ALL' ? items : items.filter((item) => item.group === filter)

  return (
    <>
      <div className="card">
        <div className="row">
          <select value={filter} onChange={(e) => setFilter(e.target.value as MuscleGroup | 'ALL')}>
            <option value="ALL">All muscle groups</option>
            {MUSCLE_GROUPS.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <button type="button" onClick={() => setItems((list) => [...list].reverse())}>
            Reverse
          </button>
          <button type="button" onClick={() => setItems(INITIAL)}>
            Reset
          </button>
          <label className="inline">
            <input
              type="checkbox"
              checked={useIndexAsKey}
              onChange={(e) => setUseIndexAsKey(e.target.checked)}
            />
            use index as key (bad)
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="muted">No exercises for {filter}.</p>
        ) : (
          <ul className="list">
            {visible.map((item, index) => (
              <li key={useIndexAsKey ? index : item.id} className="card row-between">
                <span>
                  {item.name} <span className="tag">{item.group}</span>
                </span>
                {/* Uncontrolled input: its text lives in the DOM, tied to the key. */}
                <input placeholder="type a note, then Reverse" />
              </li>
            ))}
          </ul>
        )}
        <p className="muted">
          Type a note in the first row, then click Reverse. With id keys the note moves with its exercise.
          With index keys it stays in row 1: React matched the wrong items.
        </p>
      </div>
    </>
  )
}
