# 03 · Lists, keys and conditional rendering

> Level 1 · Beginner · Demo: `/lessons/lists` · Code: `src/lessons/L03ListsAndConditionals.tsx`, `src/pages/WorkoutsPage.tsx`

## Rendering a list

```tsx
<ul>
  {workouts.map((workout) => (
    <li key={workout.id}>{workout.name}</li>
  ))}
</ul>
```

## Keys

`key` tells React **which item is which** between renders, so it can keep each item's DOM and state attached to the right item.

- Use a stable, unique id, usually the database id.
- Don't use the array index if the list can be reordered, filtered or have items removed. Tick "use index as key" in the demo, type a note, press **Reverse**, and watch the note stay in the wrong row.
- Don't use `Math.random()`: a new key on every render means a new component on every render.

## Conditional rendering

```tsx
{loading && <Loading />}                                        // show or nothing
{items.length === 0 ? <p>Empty</p> : <List items={items} />}    // either/or
if (!workout) return null                                       // early return
```

⚠️ `{count && <X />}` renders a literal **0** when `count` is 0. Use `{count > 0 && <X />}`.

## Try it

1. In `WorkoutsPage`, show "🔥 Heavy" next to workouts with volume over 4,000 kg.
2. Add a "Sort by name" button to the lesson's list (sort a copy: `[...items].sort(...)`).
3. Show "No workouts this week" when the list is empty.

## Further reading

- [react.dev: Rendering lists](https://react.dev/learn/rendering-lists)
- [react.dev: Conditional rendering](https://react.dev/learn/conditional-rendering)
- [react.dev: Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) (how keys affect state)
