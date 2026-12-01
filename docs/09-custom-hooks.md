# 09 · Custom hooks

> Level 3 · Fresher · Demo: `/lessons/custom-hooks` · Code: `src/hooks/useFetch.ts`, `src/hooks/useLocalStorage.ts`

## What a custom hook is

A function whose name starts with `use` and that calls other hooks. It shares **logic**, not UI. Each component that calls it gets its **own** state.

```tsx
const [note, setNote] = useLocalStorage('gymlog.note', '')    // like useState, but survives reloads
const { data, error, loading, reload } = useFetch(loadWorkout) // loading/error/data + cancellation
```

## Rules of hooks

1. Only call hooks at the **top level**: never inside `if`, loops or nested functions.
2. Only call them from components or other hooks.

React identifies each `useState` by its **call order**. A conditional hook shifts the order and mixes up the state. The linter (`react/rules-of-hooks`) enforces this.

## Reading `useFetch`

- **AbortController** in the effect; **abort in the cleanup**. Switching workout 1 → 2 → 3 quickly cancels the stale requests, so only the latest response is shown. Watch DevTools → Network.
- **Derived `loading`:** instead of `setLoading(true)` inside the effect (an extra render, and something to keep in sync), the hook remembers *which* request its result belongs to. If that isn't the current one, we're loading.
- **`fetcher` must be stable.** Pages wrap it in `useCallback(..., [id])`, or define it outside the component (`RecordsPage`). Otherwise a new function every render → the effect runs every render → infinite requests.
- `reload()` bumps a counter in the dependency array to force a refetch.

## Reading `useLocalStorage`

- **Lazy initial state** `useState(() => read())`: the function runs on the first render only.
- An effect **synchronises** state → `localStorage` whenever it changes.
- `try/catch` because storage can be blocked (private mode, quotas).

## Testing hooks

`useLocalStorage.test.ts` uses `renderHook` and `act`. See doc 12.

## Try it

1. Write `useDocumentTitle(title)` and use it on every page.
2. Write `useDebouncedValue(value, ms)` and use it for the search box on the Records page.
3. Write `useOnlineStatus()` with `navigator.onLine` and the `online`/`offline` events (remember the cleanup).
4. Delete the `useCallback` in `WorkoutsPage` and watch the Network tab. Then put it back!

## Further reading

- [react.dev: Reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [react.dev: Rules of hooks](https://react.dev/reference/rules/rules-of-hooks)
- [react.dev: Fetching data with effects](https://react.dev/reference/react/useEffect#fetching-data-with-effects)
- [usehooks-ts](https://usehooks-ts.com/) (a library of common custom hooks: read their source)
