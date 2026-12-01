# 02 · State and events

> Level 1 · Beginner · Demo: `/lessons/state` · Code: `src/lessons/L02StateAndEvents.tsx`

## State = a component's memory

```tsx
const [reps, setReps] = useState(0)
<button onClick={() => setReps(reps + 1)}>+1</button>
```

1. `useState(0)` returns the current value and a setter.
2. Calling `setReps(...)` asks React to **re-render**: run the component function again.
3. On that render, `useState` returns the new value.

A normal `let` variable is recreated on every render, so changes are lost. Try the "normal variable" button in the demo.

## Three rules that prevent most beginner bugs

**1. State is a snapshot.** Inside one render, `reps` never changes. Calling `setReps(reps + 1)` three times sets it to `reps + 1` three times. To build on the latest value, pass an **updater function**: `setReps(r => r + 1)`.

**2. Never mutate state.** React compares old and new values with `===`. Mutating keeps the same object, so React thinks nothing changed:

```tsx
log.push('Set 1')              // ❌ same array, no re-render
setLog([...log, 'Set 1'])      // ✅ new array
setForm({ ...form, sets: 5 })  // ✅ new object
```

**3. Don't store what you can compute.** If you have `sets` and `reps`, compute `volume = sets * reps * weight` during render. Don't put it in state too.

## Events

Pass a **function** to `onClick`, `onChange`, `onSubmit`... Don't call it:

```tsx
<button onClick={handleClick}>      ✅ pass the function
<button onClick={handleClick()}>    ❌ calls it during render
<button onClick={() => remove(id)}> ✅ wrap it to pass arguments
```

## Try it

1. Make "+3 (broken)" work using updater functions.
2. Add a "−1" button that never goes below 0.
3. Store `{ reps, weight }` objects in `log` instead of strings.

## Further reading

- [react.dev: State, a component's memory](https://react.dev/learn/state-a-components-memory)
- [react.dev: Responding to events](https://react.dev/learn/responding-to-events)
- [react.dev: State as a snapshot](https://react.dev/learn/state-as-a-snapshot)
- [react.dev: Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [react.dev: Updating objects in state](https://react.dev/learn/updating-objects-in-state) · [Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
