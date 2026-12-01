import { useCallback, useEffect, useRef, useState } from 'react'

/*
 * LESSON 5 · Component lifecycle and useEffect
 *
 * Every component goes through:
 *   MOUNT    first time it appears on screen
 *   UPDATE   re-renders because its state or props changed (can happen many times)
 *   UNMOUNT  it's removed from the screen
 *
 * useEffect(setup, deps) runs `setup` AFTER React has updated the screen:
 *   useEffect(fn, [])        -> after mount only (cleanup runs on unmount)
 *   useEffect(fn, [a, b])    -> after mount AND whenever a or b changed
 *   useEffect(fn)            -> after EVERY render (rarely what you want)
 * If setup returns a function, that's the CLEANUP. It runs before the next setup and on unmount.
 *
 * Effects are for SYNCHRONISING with things outside React: timers, network, subscriptions,
 * the DOM, localStorage. Not for computing values from props/state (just compute them).
 */

type RestTimerProps = {
  seconds: number
  onLog: (message: string) => void
}

function RestTimer({ seconds, onLog }: RestTimerProps) {
  const [remaining, setRemaining] = useState(seconds)

  // When the `seconds` PROP changes, restart the countdown. Adjusting state during render
  // (instead of in an effect) is the pattern React recommends; it avoids an extra render.
  // See "You might not need an effect" in docs/05-lifecycle-and-effects.md
  const [startedFrom, setStartedFrom] = useState(seconds)
  if (seconds !== startedFrom) {
    setStartedFrom(seconds)
    setRemaining(seconds)
  }

  // A ref survives re-renders, and changing it does NOT cause a render. We use one to count
  // renders. (Reading refs during render is normally a mistake, so the linter warns; this is
  // demo-only code.)
  const renders = useRef(0)
  // eslint-disable-next-line react/refs
  renders.current += 1

  // 1) MOUNT / UNMOUNT
  useEffect(() => {
    onLog('🟢 mounted')
    return () => onLog('🔴 unmounted (cleanup of the [] effect)')
  }, [onLog])

  // 2) UPDATE: runs on mount and every time `seconds` changes
  useEffect(() => {
    onLog(`🟡 effect with [seconds]: seconds is now ${seconds}`)
  }, [seconds, onLog])

  // 3) A real side effect that NEEDS cleanup: a timer
  useEffect(() => {
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000)
    onLog(`⏱️ interval ${id} started`)
    return () => {
      // Without this, every change of `seconds` would add ANOTHER interval and the timer
      // would speed up. Unmounting without it would leak a timer forever.
      clearInterval(id)
      onLog(`🧹 interval ${id} cleared`)
    }
  }, [seconds, onLog])

  return (
    <div className="card">
      <h4>Rest timer ({seconds}s)</h4>
      <p className="big">{remaining > 0 ? `${remaining}s` : 'Go! 💪'}</p>
      {/* eslint-disable-next-line react/refs */}
      <p className="muted">This component has rendered {renders.current} times.</p>
    </div>
  )
}

export function L05Lifecycle() {
  const [visible, setVisible] = useState(true)
  const [seconds, setSeconds] = useState(10)
  const [log, setLog] = useState<string[]>([])

  // useCallback so RestTimer's effects don't re-run just because the parent re-rendered.
  const addLog = useCallback((message: string) => {
    const time = new Date().toLocaleTimeString()
    setLog((previous) => [`${time}  ${message}`, ...previous].slice(0, 30))
  }, [])

  return (
    <>
      <div className="row">
        <button type="button" onClick={() => setVisible((v) => !v)}>
          {visible ? 'Unmount timer' : 'Mount timer'}
        </button>
        <button type="button" onClick={() => setSeconds((s) => s + 5)} disabled={!visible}>
          +5 seconds (update props)
        </button>
        <button type="button" className="link" onClick={() => setLog([])}>
          Clear log
        </button>
      </div>

      {visible && <RestTimer seconds={seconds} onLog={addLog} />}

      <div className="card">
        <h4>Lifecycle log (newest first)</h4>
        <pre className="log">{log.join('\n') || '…'}</pre>
        <p className="muted">
          In development you may see <em>mounted → unmounted → mounted</em> right at the start. That's not a
          bug: <code>&lt;StrictMode&gt;</code> (in main.tsx) mounts every component twice to check that your
          cleanups work. It doesn't happen in production builds.
        </p>
      </div>
    </>
  )
}
