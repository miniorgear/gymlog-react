import { memo, useCallback, useMemo, useRef, useState } from 'react'

/*
 * LESSON 11 · Rendering and performance: memo, useMemo, useCallback
 *
 * When a component re-renders, ALL its children re-render too, by default. That's usually
 * fine: React is fast. Optimise only when you measure a problem.
 *
 *   memo(Component)          -> skip re-rendering if the props are the same (===)
 *   useMemo(() => x, deps)   -> cache an expensive VALUE until deps change
 *   useCallback(fn, deps)    -> cache a FUNCTION, so a memo child gets the same prop
 *
 * Note: the React Compiler (an optional build plugin) can add this memoisation automatically.
 */

// Demo-only helper. Reading/writing refs during render is normally a mistake (the linter warns),
// but it's the simplest way to SHOW how often a component renders.
function useRenderCount() {
  const count = useRef(0)
  // eslint-disable-next-line react/refs
  count.current += 1
  // eslint-disable-next-line react/refs
  return count.current
}

type ChildProps = { label: string; onClick: () => void }

function PlainChild({ label, onClick }: ChildProps) {
  const renders = useRenderCount()
  return (
    <button type="button" onClick={onClick}>
      {label}: rendered {renders}×
    </button>
  )
}

const MemoChild = memo(PlainChild)

function slowWarmupSets(topSetKg: number) {
  // Pretend this is expensive.
  const start = performance.now()
  while (performance.now() - start < 30) {
    /* busy wait 30 ms */
  }
  return [0.4, 0.6, 0.8].map((pct) => Math.round((topSetKg * pct) / 2.5) * 2.5)
}

export function L11Performance() {
  const [ticks, setTicks] = useState(0)
  const [topSet, setTopSet] = useState(100)
  const [useMemoOn, setUseMemoOn] = useState(true)

  const plainHandler = () => console.log('clicked') // new function every render
  const stableHandler = useCallback(() => console.log('clicked'), []) // same function every render

  const memoWarmup = useMemo(() => slowWarmupSets(topSet), [topSet])
  const warmup = useMemoOn ? memoWarmup : slowWarmupSets(topSet)

  return (
    <>
      <div className="card">
        <h4>Re-render the parent</h4>
        <button type="button" onClick={() => setTicks((t) => t + 1)}>
          Parent state +1 (now {ticks})
        </button>
        <div className="grid">
          <PlainChild label="Plain child" onClick={plainHandler} />
          <MemoChild label="memo child + new function" onClick={plainHandler} />
          <MemoChild label="memo child + useCallback" onClick={stableHandler} />
        </div>
        <p className="muted">
          Only the last one stops re-rendering. <code>memo</code> alone isn't enough when a prop is a function
          created during render: it's a new object each time, so the props are never "the same".
        </p>
      </div>

      <div className="card">
        <h4>useMemo for an expensive calculation</h4>
        <label className="inline">
          <input type="checkbox" checked={useMemoOn} onChange={(e) => setUseMemoOn(e.target.checked)} />{' '}
          useMemo on
        </label>
        <label>
          Top set (kg)
          <input
            type="number"
            value={topSet}
            step={2.5}
            onChange={(e) => setTopSet(Number(e.target.value))}
          />
        </label>
        <p>Warm-up sets: {warmup.join(' → ')} kg</p>
        <p className="muted">
          With useMemo off, every click on "Parent state +1" above re-runs a 30 ms calculation. Click quickly
          and feel the lag.
        </p>
      </div>
    </>
  )
}
