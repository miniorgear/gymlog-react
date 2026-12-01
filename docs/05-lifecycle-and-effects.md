# 05 · Component lifecycle and `useEffect`

> Level 2 · Junior · Demo: `/lessons/lifecycle` · Code: `src/lessons/L05Lifecycle.tsx`, `src/hooks/useFetch.ts`

## The lifecycle

```
MOUNT ──▶ UPDATE ──▶ UPDATE ──▶ ... ──▶ UNMOUNT
first      state or props changed       removed from the screen
render     → re-render
```

Rendering must be pure: just calculate JSX. Anything that touches the **outside world** (timers, network, `localStorage`, `document.title`, subscriptions) goes in an **effect**, which React runs *after* the screen updates.

## `useEffect(setup, dependencies)`

```tsx
useEffect(() => {
  const id = setInterval(tick, 1000)     // setup
  return () => clearInterval(id)          // cleanup
}, [seconds])                             // dependencies
```

| Dependencies | Setup runs | Cleanup runs |
|---|---|---|
| `[]` | After mount | On unmount |
| `[a, b]` | After mount, and after any render where `a` or `b` changed | Before each re-run, and on unmount |
| *(none)* | After **every** render | Before each re-run, and on unmount |

The demo logs every step. Press **+5 seconds** and watch the old interval get **cleared** before the new one **starts**. Press **Unmount** and see the cleanups run.

## Mapping to class components (you'll see these in older code)

| Class lifecycle method | Hooks equivalent |
|---|---|
| `componentDidMount` | `useEffect(fn, [])` |
| `componentDidUpdate` | `useEffect(fn, [deps])` |
| `componentWillUnmount` | the cleanup returned from `useEffect` |
| `shouldComponentUpdate` | `memo()` (doc 11) |

## StrictMode's double mount

In development, `<StrictMode>` (see `main.tsx`) mounts → unmounts → mounts every component once, to prove your cleanup works. If your effect breaks when run twice, it was already buggy. This doesn't happen in production builds.

## You might not need an effect

Effects are for *synchronising with external systems*, not for computing values. Common mistakes:

```tsx
// ❌ state + effect to derive a value: an extra render, and they can get out of sync
const [volume, setVolume] = useState(0)
useEffect(() => setVolume(sets * reps * weight), [sets, reps, weight])

// ✅ just compute it during render
const volume = sets * reps * weight
```

- Reacting to a user action? Do it in the **event handler**, not an effect.
- Resetting state when a prop changes? Use a `key`, or adjust state during render (see how `RestTimer` handles a new `seconds` prop).
- `useFetch` derives `loading` instead of storing it. See doc 09.

## Fetching in an effect: race conditions

If `id` changes from 1 → 2 quickly, response 1 might arrive *after* response 2 and overwrite it. The fix is cleanup: `useFetch` aborts the old request with an `AbortController`.

## Try it

1. Remove `clearInterval` from the cleanup, then click +5 several times. The timer speeds up because the intervals pile up.
2. Make the page title show the remaining time: `useEffect(() => { document.title = ... }, [remaining])`.
3. Remove `[seconds, onLog]` from an effect entirely and watch the log.

## Further reading

- [react.dev: Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [react.dev: Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)
- [react.dev: You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect) ⭐ the most useful page in the React docs
- [react.dev: `<StrictMode>`](https://react.dev/reference/react/StrictMode)
- [react.dev: `useEffect` reference](https://react.dev/reference/react/useEffect)
