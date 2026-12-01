# 08 · Talking to the API, and routing

> Level 2 · Junior → Level 3 · Fresher
> Code: `src/api/*`, `src/pages/*`, `src/App.tsx`, `vite.config.ts`

## The API layer

Components never call `fetch` directly. They use `api` from `src/api`:

```
src/api/
├── types.ts     GymlogApi type (what the UI can ask for) + ApiError
├── httpApi.ts   real implementation, fetch() → Spring Boot
├── mockApi.ts   fake in-memory implementation (npm run dev:mock)
└── index.ts     exports `api`: picks one based on VITE_USE_MOCK
```

This is **dependency inversion**, the same idea as Spring's DI: components depend on the `GymlogApi` type, not on how it's implemented. Tests swap it for a mock (`WorkoutsPage.test.tsx`).

`fetch` quirks that `httpApi.request()` handles for you:
- `fetch` does **not** throw on 404/500, only on network failure. Check `response.ok`.
- A `204 No Content` response has no JSON to parse.
- The Spring Boot API's errors are ProblemDetail JSON; they become an `ApiError` with `status` and `fieldErrors`.

## Every data screen has three states

```tsx
const { data, error, loading, reload } = useFetch(loadWorkouts)

{loading && !data && <Loading />}
{error && <ErrorMessage error={error} onRetry={reload} />}
{data && <List items={data.content} />}
```

After a create/update/delete, the page calls `reload()` to refetch. That's simple and always correct. Optimistic updates (change the UI first, roll back on error) are a good fresher-level exercise.

## Where's the backend? The dev proxy

In development the browser calls `http://localhost:5173/api/...` and **Vite forwards it** to `http://localhost:8080` (`server.proxy` in `vite.config.ts`). The browser only sees one origin, so CORS never comes up. In production either:
- Nginx does the same proxying (`docker/nginx.conf.template`), or
- you build with `VITE_API_URL=https://api.example.com` and the backend allows your origin (`APP_CORS_ALLOWED_ORIGINS` in the Spring Boot repo).

`VITE_*` variables are inlined at **build** time and are visible to anyone. Never put secrets in them.

## Routing with React Router

```tsx
<Routes>
  <Route element={<Layout />}>                       {/* shared header, renders <Outlet /> */}
    <Route index element={<HomePage />} />            {/* /            */}
    <Route path="workouts" element={<WorkoutsPage />} />
    <Route path="workouts/:id" element={<WorkoutDetailPage />} />   {/* useParams().id */}
    <Route path="*" element={<NotFoundPage />} />     {/* everything else */}
  </Route>
</Routes>
```

- `<Link to="/workouts">` navigates without reloading the page; a plain `<a href>` reloads everything.
- `<NavLink>` adds `class="active"` to the current page's link (styled in `index.css`).
- `useNavigate()` navigates from code (after deleting a workout).
- `useParams()` reads `:id`. It's always a **string**: `Number(id)`.

**SPA fallback:** `/workouts/3` isn't a real file on the server. The server must return `index.html` for unknown paths so React Router can take over. Vite does this in dev; for production see `docker/nginx.conf.template`, `vercel.json` and `public/_redirects`.

## Try it

1. Stop the backend and reload `/workouts`. See the error state, start it again, click "Try again".
2. Run `npm run dev:mock` and compare.
3. Add a `/workouts/:id/edit` page that uses `PUT /api/workouts/{id}` (add `updateWorkout` to `GymlogApi`, `httpApi` *and* `mockApi`, and TypeScript will remind you).
4. Make "Mark done" **optimistic**: update the UI immediately, revert if the API fails.
5. Add `?page=2` to the URL with `useSearchParams` so pagination survives a reload.

## Further reading

- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
- [React Router docs](https://reactrouter.com/home) (this app uses "declarative mode")
- [Vite: Env variables and modes](https://vite.dev/guide/env-and-mode) · [Vite: server.proxy](https://vite.dev/config/server-options#server-proxy)
- [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [TanStack Query](https://tanstack.com/query/latest) (what most teams use for server data; do exercise 4 first)
