import type { ReactNode } from 'react'

/*
 * LESSON 1 · Components, JSX and props
 *
 * - A component is a function that returns JSX. Its name MUST start with a capital letter.
 * - JSX looks like HTML but is JavaScript: use {curly braces} to put any JS expression inside.
 * - Props are the component's inputs. They're READ-ONLY: a component never changes its props.
 * - `children` is a special prop: whatever you put between <Tag> and </Tag>.
 */

type PlateProps = {
  kg: number
  color: string
}

// A tiny component with two props.
function Plate({ kg, color }: PlateProps) {
  return (
    <span className="plate" style={{ background: color }}>
      {kg}
    </span>
  )
}

// A component that receives `children`.
function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card">
      <h4>{title}</h4>
      {children}
    </div>
  )
}

// Computed once when the module loads. (Calling new Date() during render would give a
// different value on every render: components should be PURE, same props -> same output.)
const TODAY = new Date().toLocaleDateString()

export function L01Components() {
  const barKg = 20
  const plates = [25, 10, 5] // one side of the bar
  const total = barKg + 2 * plates.reduce((sum, kg) => sum + kg, 0)

  return (
    <>
      <Panel title="Same component, different props">
        <Plate kg={25} color="#d33" />
        <Plate kg={20} color="#36c" />
        <Plate kg={10} color="#3a3" />
      </Panel>

      <Panel title="JSX expressions: {any JavaScript}">
        <p>
          Bar ({barKg} kg) + 2 × [{plates.join(' + ')}] = <strong>{total} kg</strong>
        </p>
        <p className="muted">Today is {TODAY}</p>
      </Panel>

      <Panel title="Composition: components inside components">
        <Panel title="I'm a Panel inside a Panel">
          <p>Big UIs are just small components nested together.</p>
        </Panel>
      </Panel>
    </>
  )
}
