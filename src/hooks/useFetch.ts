import { useEffect, useState } from 'react'

type Result<T> = {
  fetcher: unknown // which request this result belongs to
  reloadKey: number
  data: T | null
  error: Error | null
}

/**
 * CUSTOM HOOK: load data when a component mounts (and again when `fetcher` changes).
 *
 *   const loadWorkout = useCallback((signal) => api.getWorkout(id, signal), [id])
 *   const { data, error, loading, reload } = useFetch(loadWorkout)
 *
 * Why must `fetcher` be wrapped in useCallback? Because a new function is created on every
 * render, and a new function in the dependency array means "run the effect again", forever.
 * useCallback returns the SAME function until `id` changes. See docs/09-custom-hooks.md
 *
 * In bigger apps a library like TanStack Query does this (plus caching). Writing it once
 * yourself is the best way to understand what those libraries do.
 */
export function useFetch<T>(fetcher: (signal: AbortSignal) => Promise<T>) {
  const [result, setResult] = useState<Result<T> | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    // AbortController lets us CANCEL the request if the component unmounts or `fetcher`
    // changes before the response arrives. Without it, a slow old response could overwrite
    // a newer one (a "race condition").
    const controller = new AbortController()

    fetcher(controller.signal)
      .then((data) => setResult({ fetcher, reloadKey, data, error: null }))
      .catch((error: Error) => {
        if (controller.signal.aborted) return // we cancelled it; ignore
        setResult({ fetcher, reloadKey, data: null, error })
      })

    // CLEANUP: runs before the effect runs again, and when the component unmounts.
    return () => controller.abort()
  }, [fetcher, reloadKey])

  // DERIVED STATE: we don't store `loading` separately. We're loading whenever the result
  // we have doesn't belong to the CURRENT request. One source of truth, nothing to keep in sync.
  const loading = result === null || result.fetcher !== fetcher || result.reloadKey !== reloadKey

  return {
    data: result?.data ?? null, // the previous data stays visible while the next request loads
    error: loading ? null : (result?.error ?? null),
    loading,
    reload: () => setReloadKey((key) => key + 1),
  }
}
