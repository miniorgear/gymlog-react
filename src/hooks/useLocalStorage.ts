import { useEffect, useState } from 'react'

/**
 * Like useState, but the value survives a page reload (it's saved in localStorage).
 *
 *   const [unit, setUnit] = useLocalStorage<'kg' | 'lb'>('unit', 'kg')
 *
 * A custom hook is just a function whose name starts with "use" and that calls other hooks.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // LAZY INITIAL STATE: passing a function means it only runs on the first render,
  // not on every render. Reading localStorage is slow-ish, so this matters.
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? (JSON.parse(stored) as T) : initialValue
    } catch {
      return initialValue // private mode, blocked storage, invalid JSON...
    }
  })

  // SYNCHRONISING with something outside React = a textbook use of useEffect.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // ignore: the app still works, it just won't remember
    }
  }, [key, value])

  return [value, setValue] as const
}
