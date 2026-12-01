# 11 · Rendering and performance

> Level 3 · Fresher · Demo: `/lessons/performance` · Code: `src/lessons/L11Performance.tsx`, `src/pages/RecordsPage.tsx`

## When does a component re-render?

1. Its **state** changes.
2. Its **parent** re-renders, *regardless of whether its props changed*.
3. A **context** it uses changes.

Re-rendering is normally cheap, and React only touches the DOM where the output differs. **Measure before optimising**: use the React DevTools **Profiler** and "Highlight updates when components render".

## The three tools

| Tool | Caches | Use when |
|---|---|---|
| `memo(Component)` | The rendered output, while props are `===` equal | A child is slow to render and often gets the same props |
| `useMemo(() => value, deps)` | A computed **value** | The calculation is expensive (sorting/filtering big lists) or the value is passed to a `memo` child |
| `useCallback(fn, deps)` | A **function** | The function is passed to a `memo` child or used in an effect's deps (`useFetch`!) |

## The classic surprise (try it in the demo)

`memo` alone often does nothing: `onClick={() => ...}` creates a **new function** every render, so the props are never equal. `memo` + `useCallback` together stop the re-render.

## In this app

- `RecordsPage`: `useMemo` for the filtered and sorted list (derived data).
- Every page: `useCallback` so `useFetch` doesn't refetch on every render. That one is about **correctness**, not speed.

## React Compiler

The [React Compiler](https://react.dev/learn/react-compiler) is a build plugin that inserts this memoisation for you. It requires your components to follow the rules (pure render, no mutation), which is one more reason to follow them. The linter rules you'll see in this repo (`react/refs`, `react/purity`...) come from the same analysis.

## Other things that matter more than memo

- Keep state **close** to where it's used, so fewer components re-render.
- Don't create components inside components (they remount every render).
- Lists with thousands of rows: virtualise them (`@tanstack/react-virtual`).
- Code-split big pages: `const Page = lazy(() => import('./Page'))` + `<Suspense>`.

## Try it

1. Open React DevTools → Profiler, record clicking "Parent state +1", and compare the three children.
2. Turn off `useMemo` in the demo and feel the 30 ms lag.
3. Lazy-load `LessonsPage` with `React.lazy` and check `npm run build`'s output: a new chunk.

## Further reading

- [react.dev: `memo`](https://react.dev/reference/react/memo) · [`useMemo`](https://react.dev/reference/react/useMemo) · [`useCallback`](https://react.dev/reference/react/useCallback)
- [react.dev: Render and commit](https://react.dev/learn/render-and-commit)
- [react.dev: React Compiler](https://react.dev/learn/react-compiler)
- [react.dev: `lazy`](https://react.dev/reference/react/lazy)
- [Kent C. Dodds: When to useMemo and useCallback](https://kentcdodds.com/blog/usememo-and-usecallback)
