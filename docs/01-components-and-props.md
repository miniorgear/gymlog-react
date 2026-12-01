# 01 · Components, JSX and props

> Level 1 · Beginner · Demo: `/lessons/components` · Code: `src/lessons/L01Components.tsx`, `src/components/ExerciseCard.tsx`

## Components

A component is a **function that returns JSX**. Its name starts with a capital letter so React can tell it apart from HTML tags.

```tsx
function Weight({ kg }: { kg: number }) {
  return <span className="weight">{kg} kg</span>
}

<Weight kg={100} />        // use it like an HTML tag
```

## JSX rules

- Return **one** root element. Use `<>...</>` (a Fragment) to group without an extra `div`.
- `className`, not `class`. `htmlFor`, not `for`. Events are camelCase: `onClick`.
- `{ }` holds any JavaScript **expression**: `{sets * reps}`, `{name.toUpperCase()}`, `{list.map(...)}`.
- Every tag must close: `<input />`, `<br />`.

## Props

Props are a component's **inputs**: an object you destructure in the parameters.

- They're **read-only**. A component never changes its own props.
- Anything can be a prop: strings, numbers, objects, arrays, **functions** (callbacks), other JSX.
- `children` is whatever you nest inside: `<Panel title="x">this is children</Panel>`.

Look at `ExerciseCard`: it receives `exercise` (data) and `onToggle` (a function). The card doesn't know how to save anything. It just calls `onToggle(exercise)` and lets the parent decide. Data flows **down** through props; events flow **up** through callbacks.

## Pure components

Given the same props, a component should return the same JSX, with no side effects while rendering. That's why `L01Components` computes `TODAY` outside the component instead of calling `new Date()` inside it.

## Try it

1. Add a `Plate` with `kg={2.5}` and a new colour.
2. Give `Plate` an optional `label?: string` prop and show it under the number.
3. In `ExerciseCard`, show "🔥" when `weightKg >= 100`.

## Further reading

- [react.dev: Your first component](https://react.dev/learn/your-first-component)
- [react.dev: Writing markup with JSX](https://react.dev/learn/writing-markup-with-jsx)
- [react.dev: Passing props to a component](https://react.dev/learn/passing-props-to-a-component)
- [react.dev: Keeping components pure](https://react.dev/learn/keeping-components-pure)
- [react.dev: Thinking in React](https://react.dev/learn/thinking-in-react) (read this one twice)
