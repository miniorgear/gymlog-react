# 04 · Forms

> Level 1 · Beginner · Demo: `/lessons/forms` · Code: `src/lessons/L04Forms.tsx`, `src/components/WorkoutForm.tsx`, `src/components/ExerciseForm.tsx`

## Controlled inputs (the default)

```tsx
const [name, setName] = useState('')
<input value={name} onChange={(e) => setName(e.target.value)} />
```

React state is the single source of truth: you can validate as the user types, reset the form, disable the submit button, or show live previews (see the kg → lb converter).

## Uncontrolled inputs

```tsx
<input name="exercise" defaultValue="Squat" ref={nameRef} />
// read on submit: nameRef.current.value, or new FormData(form).get('exercise')
```

Less code; fine when you only need the values on submit.

## Submitting

```tsx
async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()        // otherwise the browser reloads the page
  setSubmitting(true)
  try { await onSubmit(...) } catch (err) { setError(...) } finally { setSubmitting(false) }
}
```

`ExerciseForm` shows two more patterns:
- **One state object + one `handleChange`** using the input's `name` attribute.
- **Server-side validation errors:** the Spring Boot API returns `{ errors: { sets: "must be ≥ 1" } }` with status 400, and each message appears under its field. Try sets = 0.

Note that `<input type="number">` still gives you a **string** in `e.target.value`. Convert it with `Number(...)`.

## Try it

1. Add client-side validation to `ExerciseForm`: name required, sets 1–100.
2. Add a "notes" textarea to the exercise form (and see what the API does with an unknown field).
3. Disable "Add workout" while the name is empty.

## Further reading

- [react.dev: `<input>` reference](https://react.dev/reference/react-dom/components/input)
- [react.dev: Reacting to input with state](https://react.dev/learn/reacting-to-input-with-state)
- [MDN: FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData)
- [React Hook Form](https://react-hook-form.com/) (popular library for big forms, once you know the basics)
