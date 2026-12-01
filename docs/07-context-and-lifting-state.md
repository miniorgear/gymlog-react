# 07 · Sharing state: lifting state up and context

> Level 2 · Junior · Demo: `/lessons/context` · Code: `src/lessons/L07ContextAndLifting.tsx`, `src/context/UnitContext.tsx`, `src/pages/WorkoutDetailPage.tsx`

## Lifting state up

Two components need the same data? Move the state to their **closest common parent**, then pass the value down and a setter (or callback) down too.

```tsx
function Parent() {
  const [target, setTarget] = useState(100)
  return (
    <>
      <TargetPicker target={target} onChange={setTarget} />   {/* edits it */}
      <PlateCalculator target={target} />                      {/* reads it */}
    </>
  )
}
```

`WorkoutDetailPage` does the same with real data: `ExerciseCard` calls `onToggle`, and the page calls the API and reloads.

## Prop drilling, and context as the fix

When a value is needed **everywhere** (theme, current user, language, units), passing it through every component in between gets tedious. **Context** lets any descendant read it directly:

```tsx
const UnitContext = createContext<UnitContextValue | null>(null)

// 1. Provide it, once, high up (main.tsx)
<UnitProvider><App /></UnitProvider>

// 2. Read it anywhere below
const { unit, toggleUnit } = useUnit()
```

In this app the **KG/LB** toggle in the header changes every weight on every page, and the `Weight` component never receives `unit` as a prop.

## When *not* to use context

- For state only two or three nearby components need: lift it instead.
- For server data (workouts, records): fetch it where it's needed, or use a data library (TanStack Query).
- For frequently changing values: every consumer re-renders on each change.

For large apps with lots of shared client state, people reach for Zustand, Redux Toolkit or Jotai. Learn context first; it's what those build on.

## Try it

1. Add a `ThemeContext` (light/dark) with a toggle in the header.
2. Move the `target` state into a context and see how much code changes. Was it worth it?
3. Use `useUnit()` in `ExerciseForm` so the weight input accepts the user's unit.

## Further reading

- [react.dev: Sharing state between components](https://react.dev/learn/sharing-state-between-components)
- [react.dev: Passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context)
- [react.dev: Scaling up with reducer and context](https://react.dev/learn/scaling-up-with-reducer-and-context)
