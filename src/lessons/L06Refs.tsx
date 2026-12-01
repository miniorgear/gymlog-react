import { useEffect, useRef, useState } from 'react'

/*
 * LESSON 6 · useRef
 *
 * A ref is a box { current: ... } that:
 *   - keeps its value between renders (like state)
 *   - does NOT trigger a re-render when you change it (unlike state)
 *
 * Two uses:
 *   1. Point at a DOM element: <input ref={inputRef} /> then inputRef.current.focus()
 *   2. Remember something that isn't displayed: an interval id, the previous value...
 */

export function L06Refs() {
  // 1) DOM ref
  const inputRef = useRef<HTMLInputElement>(null)

  // 2) Stopwatch: the interval id lives in a ref; the displayed time lives in state.
  const [elapsedMs, setElapsedMs] = useState(0)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)

  function start() {
    if (intervalRef.current !== null) return
    const startedAt = Date.now() - elapsedMs
    intervalRef.current = window.setInterval(() => setElapsedMs(Date.now() - startedAt), 100)
    setRunning(true)
  }

  function stop() {
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current)
    intervalRef.current = null
    setRunning(false)
  }

  // Stop the interval if the user leaves the page while it runs.
  useEffect(() => stop, [])

  // 3) Ref vs state
  const clicksRef = useRef(0)
  const [clicksState, setClicksState] = useState(0)

  return (
    <>
      <div className="card">
        <h4>1. Focus an input</h4>
        <div className="row">
          <input ref={inputRef} placeholder="Exercise name" />
          <button type="button" onClick={() => inputRef.current?.focus()}>
            Focus it
          </button>
        </div>
      </div>

      <div className="card">
        <h4>2. Set timer (interval id stored in a ref)</h4>
        <p className="big">{(elapsedMs / 1000).toFixed(1)}s</p>
        <div className="row">
          <button type="button" onClick={running ? stop : start}>
            {running ? 'Stop' : 'Start'}
          </button>
          <button
            type="button"
            onClick={() => {
              stop()
              setElapsedMs(0)
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="card">
        <h4>3. Ref vs state</h4>
        <div className="row">
          <button
            type="button"
            onClick={() => {
              clicksRef.current += 1
            }}
          >
            ref += 1 (no re-render)
          </button>
          <button type="button" onClick={() => setClicksState((c) => c + 1)}>
            state += 1 (re-render)
          </button>
        </div>
        <p>
          {/* eslint-disable-next-line react/refs -- reading a ref in render is exactly the bug we're showing */}
          ref: <strong>{clicksRef.current}</strong> · state: <strong>{clicksState}</strong>
        </p>
        <p className="muted">
          Click the ref button a few times. Nothing changes on screen. Then click the state button: the
          re-render finally shows the ref's real value.
        </p>
      </div>
    </>
  )
}
