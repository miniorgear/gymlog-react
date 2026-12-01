import { useState } from 'react'
import { Weight } from '../components/Weight'
import { useUnit } from '../context/UnitContext'

/*
 * LESSON 7 · Sharing state: lifting state up, and context
 *
 * Two sibling components need the same data? Move ("lift") the state to their closest common
 * parent and pass it down as props, plus callbacks to change it. Data flows DOWN, events flow UP.
 *
 * When many components at many depths need it (theme, logged-in user, units), passing props
 * through every level gets painful ("prop drilling"). Context solves that: see UnitContext.tsx.
 */

// Child 1: edits the value, but doesn't OWN it.
function TargetPicker({ target, onChange }: { target: number; onChange: (kg: number) => void }) {
  return (
    <div className="card">
      <h4>Pick a target (child A)</h4>
      <input
        type="range"
        min={20}
        max={200}
        step={2.5}
        value={target}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <p>
        <Weight kg={target} />
      </p>
    </div>
  )
}

// Child 2: shows something derived from the same value.
function PlateCalculator({ target }: { target: number }) {
  const perSide = Math.max(0, (target - 20) / 2)
  return (
    <div className="card">
      <h4>Plates per side (child B)</h4>
      <p>
        <Weight kg={perSide} /> on each side of a 20 kg bar
      </p>
    </div>
  )
}

export function L07ContextAndLifting() {
  // The state lives in the PARENT, so both children stay in sync.
  const [target, setTarget] = useState(100)
  const { unit, toggleUnit } = useUnit()

  return (
    <>
      <div className="grid">
        <TargetPicker target={target} onChange={setTarget} />
        <PlateCalculator target={target} />
      </div>
      <div className="card">
        <h4>Context</h4>
        <p>
          Current unit from <code>useUnit()</code>: <strong>{unit}</strong>.{' '}
          <button type="button" onClick={toggleUnit}>
            Toggle
          </button>
        </p>
        <p className="muted">
          Toggling here also changes the KG/LB button in the header and every weight on every page. None of
          those components receive the unit as a prop. Reload the page: it's remembered, thanks to the
          useLocalStorage custom hook inside the provider.
        </p>
      </div>
    </>
  )
}
