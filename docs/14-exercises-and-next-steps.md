# 14 · Exercises and next steps

Commit after each exercise, so `git diff` shows exactly what you learned.

## Level 1 · Beginner

- [ ] Change the app's accent colour (`--accent` in `index.css`).
- [ ] Show a 🔥 next to workouts over 4,000 kg total volume.
- [ ] Add a "−1" button to the rep counter that can't go below 0.
- [ ] Add client-side validation to `ExerciseForm` (name required, sets 1–100).
- [ ] Add an "About" page and a link to it in the header.

## Level 2 · Junior

- [ ] Auto-focus the exercise name input after adding an exercise (`useRef`).
- [ ] Add a dark/light `ThemeContext` with a toggle.
- [ ] Show the rest timer from lesson 5 on the workout detail page after you mark an exercise done.
- [ ] Add a muscle-group filter to the workout detail page.
- [ ] Put pagination in the URL with `useSearchParams`.

## Level 3 · Fresher

- [ ] An edit-workout page using `PUT /api/workouts/{id}` (extend `GymlogApi`, `httpApi` and `mockApi`).
- [ ] Optimistic "Mark done": update immediately, roll back with an error message if the API fails.
- [ ] Replace `useFetch` with [TanStack Query](https://tanstack.com/query/latest) and compare the code.
- [ ] Write tests for `RecordsPage` and `ExerciseForm`.
- [ ] Lazy-load the lessons with `React.lazy` + `<Suspense>`.
- [ ] Add an end-to-end test with [Playwright](https://playwright.dev/).
- [ ] Deploy the frontend (Vercel/Netlify) **and** the backend (Render/Railway), and connect them.

## Where to go next

- [react.dev/learn](https://react.dev/learn): the official tutorial. Do all of it.
- [react.dev: Tutorial: Tic-Tac-Toe](https://react.dev/learn/tutorial-tic-tac-toe)
- [Full Stack Open](https://fullstackopen.com/en/) (University of Helsinki, free; React + Node + testing)
- [The Odin Project: React](https://www.theodinproject.com/paths/full-stack-javascript/courses/react)
- [roadmap.sh/react](https://roadmap.sh/react)
- Frameworks built on React, once you're comfortable: [Next.js](https://nextjs.org/learn), [React Router framework mode](https://reactrouter.com/home)
