# 06 · `useRef`

> Level 2 · Junior · Demo: `/lessons/refs` · Code: `src/lessons/L06Refs.tsx`, `src/lessons/L04Forms.tsx`

```tsx
const ref = useRef(initialValue)   // { current: initialValue }
```

A ref keeps a value **between renders** (like state), but changing `ref.current` does **not** re-render (unlike state).

| | `useState` | `useRef` |
|---|---|---|
| Survives re-renders | ✅ | ✅ |
| Changing it re-renders | ✅ | ❌ |
| Use for | What's shown on screen | DOM nodes, timer ids, "instance variables" |

## 1. DOM access

```tsx
const inputRef = useRef<HTMLInputElement>(null)
<input ref={inputRef} />
<button onClick={() => inputRef.current?.focus()}>Focus</button>
```

Use refs to focus, scroll, measure, or integrate non-React libraries (charts, maps).

## 2. Values that don't affect the UI

The stopwatch stores its **interval id** in a ref: `stop()` needs it, but nothing on screen shows it.

## Don't read refs during render

Because changing a ref doesn't re-render, what you see can be stale. Click "ref += 1" a few times in the demo: the screen only catches up when something else re-renders. The linter warns about this; the demos that do it on purpose say so in a comment.

## Try it

1. Auto-focus the exercise name input when `ExerciseForm` appears (`useEffect` + ref).
2. Add a "Lap" button to the stopwatch that records lap times in state.
3. Scroll to the new exercise after adding it (`element.scrollIntoView()`).

## Further reading

- [react.dev: Referencing values with refs](https://react.dev/learn/referencing-values-with-refs)
- [react.dev: Manipulating the DOM with refs](https://react.dev/learn/manipulating-the-dom-with-refs)
- [react.dev: `useRef` reference](https://react.dev/reference/react/useRef)
