# 10 · `useReducer`

> Level 3 · Fresher · Demo: `/lessons/reducer` · Code: `src/lessons/L10Reducer.tsx`, `src/lessons/setTrackerReducer.ts` (+ `.test.ts`)

```tsx
const [state, dispatch] = useReducer(reducer, initialState)
dispatch({ type: 'set_added', id, reps: 5, weightKg: 100 })
```

A **reducer** is a pure function `(state, action) => newState`. All the "how state changes" logic lives in one place; components only say **what happened**.

```ts
export function setTrackerReducer(state, action) {
  switch (action.type) {
    case 'set_added':   return { ...state, sets: [...state.sets, { id: action.id, reps: action.reps, weightKg: action.weightKg }] }
    case 'set_removed': return { ...state, sets: state.sets.filter((s) => s.id !== action.id) }
    case 'reset':       return initialSetTrackerState
  }
}
```

## Why bother?

- **Testable without React:** `setTrackerReducer.test.ts` is plain function calls.
- **Type-safe actions:** with a TypeScript union type, `dispatch({ type: 'set_add' })` (typo) won't compile, and the `switch` knows each action's fields.
- **Readable:** event handlers become one-liners; the rules are in one file.
- **Predictable:** pure means no randomness inside. That's why the random `id` is created in the event handler and passed **in** with the action.

## `useState` or `useReducer`?

| Prefer `useState` | Prefer `useReducer` |
|---|---|
| A few independent values | One object with several related fields |
| Simple updates | Many ways to update; next state depends on previous |
| | You want to unit-test the transitions |

Combine `useReducer` + context for app-wide state without a library (see the further-reading link). Redux works on exactly this idea.

## Try it

1. Add an `'set_edited'` action that changes the reps of one set.
2. Add `'undo'`: keep a `history` array in the state.
3. Write tests for both.

## Further reading

- [react.dev: Extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
- [react.dev: Scaling up with reducer and context](https://react.dev/learn/scaling-up-with-reducer-and-context)
- [react.dev: `useReducer` reference](https://react.dev/reference/react/useReducer)
- [Redux: Fundamentals](https://redux.js.org/tutorials/fundamentals/part-1-overview) (once this clicks)
