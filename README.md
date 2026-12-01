# 🏋️ Gymlog Web: learn React by building a workout log

A small, **real** React + TypeScript app for logging gym workouts, written for beginners who want to reach "fresher / junior developer" level.

It has two halves:

1. **The app** (`/workouts`, `/records`): list, create and delete workouts, add exercises, mark them done, see personal records, switch kg ↔ lb. Built with the same patterns you'd see at work.
2. **Interactive lessons** (`/lessons`): eleven small demos (state, lifecycle and `useEffect`, refs, context, reducers, custom hooks, memoisation...). Each one is a page you can click around **and** a source file you can edit while it hot-reloads.

It talks to the Spring Boot API in **[gymlog-spring-boot](https://github.com/training-gear/gymlog-spring-boot)**, or to a built-in **mock API** so you can start without Java.

**Stack:** React 19 · TypeScript · Vite · React Router · plain CSS · Vitest + React Testing Library · oxlint · Prettier · Docker + Nginx · GitHub Actions

---

## Contents

- [Quick start](#-quick-start)
- [Learning path](#-learning-path)
- [Project structure](#-project-structure)
- [Scripts](#-scripts)
- [Running it: all the options](#-running-it-all-the-options)
- [VS Code setup](#-vs-code-setup)
- [Configuration](#%EF%B8%8F-configuration)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Further reading](#-further-reading)

---

## 🚀 Quick start

**You need:** [Node.js 22 or 24 LTS](https://nodejs.org/).

```bash
git clone https://github.com/training-gear/gymlog-react.git
cd gymlog-react
npm install
```

### Option 1: no backend, fake data (fastest)

```bash
npm run dev:mock
```

### Option 2: with the real Spring Boot API

In the `gymlog-spring-boot` repo: `docker compose up -d && ./mvnw spring-boot:run` (API on port 8080). Then here:

```bash
npm run dev
```

Open **http://localhost:5173**. Edit any file in `src/` and the page updates instantly.

---

## 🧭 Learning path

Read the docs in order. Each has a matching live demo at `/lessons/...`, *Try it* exercises and *Further reading* links (mostly [react.dev](https://react.dev/learn)).

| # | Level | Topic | Demo | Main files |
|---|---|---|---|---|
| [00](docs/00-prerequisites.md) | 🟢 Prep | JS/TS you need, tools | — | — |
| [01](docs/01-components-and-props.md) | 🟢 Beginner | Components, JSX, props, children | `/lessons/components` | `L01Components.tsx`, `ExerciseCard.tsx` |
| [02](docs/02-state-and-events.md) | 🟢 Beginner | `useState`, events, snapshots, immutability | `/lessons/state` | `L02StateAndEvents.tsx` |
| [03](docs/03-lists-and-conditionals.md) | 🟢 Beginner | Lists, **keys**, conditional rendering | `/lessons/lists` | `L03ListsAndConditionals.tsx` |
| [04](docs/04-forms.md) | 🟢 Beginner | Controlled vs uncontrolled forms, server validation errors | `/lessons/forms` | `L04Forms.tsx`, `ExerciseForm.tsx` |
| [05](docs/05-lifecycle-and-effects.md) | 🟡 Junior | **Lifecycle**, `useEffect`, cleanup, StrictMode, "you might not need an effect" | `/lessons/lifecycle` | `L05Lifecycle.tsx` |
| [06](docs/06-refs.md) | 🟡 Junior | `useRef`: DOM access, values that don't re-render | `/lessons/refs` | `L06Refs.tsx` |
| [07](docs/07-context-and-lifting-state.md) | 🟡 Junior | Lifting state up, **context** | `/lessons/context` | `UnitContext.tsx` |
| [08](docs/08-fetching-data-and-routing.md) | 🟡→🔴 | API layer, loading/error states, dev proxy, **React Router** | the app pages | `src/api/*`, `App.tsx` |
| [09](docs/09-custom-hooks.md) | 🔴 Fresher | **Custom hooks**, rules of hooks, race conditions | `/lessons/custom-hooks` | `useFetch.ts`, `useLocalStorage.ts` |
| [10](docs/10-reducers.md) | 🔴 Fresher | `useReducer`, pure functions, typed actions | `/lessons/reducer` | `setTrackerReducer.ts` |
| [11](docs/11-performance.md) | 🔴 Fresher | Re-renders, `memo`, `useMemo`, `useCallback`, React Compiler | `/lessons/performance` | `L11Performance.tsx` |
| [12](docs/12-testing.md) | 🔴 Fresher | Vitest, Testing Library, mocking the API | — | `*.test.ts(x)` |
| [13](docs/13-build-docker-deploy.md) | 🔴 Fresher | Build, env vars, Docker + Nginx, Vercel/Netlify/Render, CI | — | `Dockerfile`, `compose*.yaml` |
| [14](docs/14-exercises-and-next-steps.md) | 🎯 All | Graded exercises and what to learn next | — | — |

**Tip:** install [React Developer Tools](https://react.dev/learn/react-developer-tools) and keep the browser console open. Several lessons log what React is doing.

---

## 📁 Project structure

```
gymlog-react/
├── index.html                  The single HTML page; React mounts into <div id="root">
├── vite.config.ts              Dev server, /api proxy, Vitest config
├── Dockerfile                  Node build → Nginx image
├── docker/nginx.conf.template  /api proxy + SPA fallback for production
├── compose.yaml                Run the production build locally
├── compose.fullstack.yaml      DB + Spring Boot API + this app, one command
├── vercel.json, public/_redirects   SPA routing on Vercel / Netlify
├── .env.development, .env.mock Settings per mode (VITE_* variables)
├── docs/                       📚 The lessons (start at 00)
├── .vscode/                    Recommended extensions, settings, debug configs
└── src/
    ├── main.tsx                ▶ Entry point: StrictMode, Router, providers
    ├── App.tsx                 Routes (which page for which URL)
    ├── index.css               All styles (plain CSS + variables, light/dark)
    ├── types.ts                Types mirroring the API's JSON
    ├── utils.ts                formatWeight, formatDate
    ├── api/                    GymlogApi type, real fetch() implementation, mock implementation
    ├── hooks/                  useFetch, useLocalStorage (custom hooks)
    ├── context/                UnitContext (kg / lb, shared app-wide)
    ├── components/             Reusable UI: Layout, ExerciseCard, forms, Weight, Loading/Error
    ├── pages/                  One component per route
    ├── lessons/                🧪 Interactive demos L01–L11 + registry (index.ts)
    └── test/setup.ts           Test setup (jest-dom matchers, cleanup)
```

---

## 📜 Scripts

| Command | Does |
|---|---|
| `npm run dev` | Dev server on :5173, `/api` proxied to `localhost:8080` |
| `npm run dev:mock` | Dev server with the in-memory fake API |
| `npm test` | Tests in watch mode |
| `npm run test:run` | Tests once (CI) |
| `npm run lint` | oxlint (rules of hooks, exhaustive deps, React Compiler checks...) |
| `npm run format` / `format:check` | Prettier |
| `npm run build` | Type-check + production build into `dist/` |
| `npm run preview` | Serve `dist/` locally |

---

## 🏃 Running it: all the options

| Option | Commands | URL |
|---|---|---|
| **Mock API** | `npm run dev:mock` | http://localhost:5173 |
| **Real API** (recommended) | Start the backend, then `npm run dev` | http://localhost:5173 |
| Backend on another port | `API_PROXY_TARGET=http://localhost:8081 npm run dev` | http://localhost:5173 |
| **Production build in Docker** | `docker compose up -d --build` (API on host :8080) | http://localhost:3000 |
| **Full stack in Docker** | Clone both repos side by side, then `docker compose -f compose.fullstack.yaml up -d --build` | http://localhost:3000 |

Full stack layout:

```
some-folder/
├── gymlog-spring-boot/
└── gymlog-react/        ← run docker compose -f compose.fullstack.yaml ... here
```

Stop with `docker compose -f compose.fullstack.yaml down` (add `-v` to wipe the database).

---

## 🧩 VS Code setup

Open the folder and accept the **recommended extensions** popup (or Extensions → `@recommended`):

| Extension | For |
|---|---|
| Prettier | Format on save (`.prettierrc.json`) |
| Oxc | Live lint warnings (hooks rules, missing deps) and fix-on-save |
| Vitest | Run and debug tests from the Testing panel |
| Error Lens | Errors shown inline, next to the code |
| Path IntelliSense | Import path autocomplete |
| Container Tools, GitLens | Docker files, git history |

`.vscode/settings.json` turns on format-on-save, uses the project's TypeScript version, and enables linked tag editing. `.vscode/launch.json` launches Chrome or Edge with the debugger attached (start `npm run dev` first), so breakpoints in `.tsx` files work.

---

## ⚙️ Configuration

| Variable | When | Default | Purpose |
|---|---|---|---|
| `VITE_API_URL` | build | *(empty)* | API origin; empty = same origin `/api` |
| `VITE_USE_MOCK` | build | `false` (`true` in `dev:mock`) | Use the fake in-memory API |
| `API_PROXY_TARGET` | `npm run dev` | `http://localhost:8080` | Where the Vite dev server proxies `/api` |
| `API_UPSTREAM` | Docker | `http://host.docker.internal:8080` | Where Nginx proxies `/api` |
| `WEB_PORT` | compose | `3000` | Host port for the container |

Local overrides go in `.env.development.local` (git-ignored). `VITE_*` values end up in the browser bundle, so never put secrets in them.

---

## ☁️ Deployment

Full guide: **[docs/13-build-docker-deploy.md](docs/13-build-docker-deploy.md)**. Short version:

**Vercel / Netlify:** import the repo (preset **Vite**, output `dist`), set `VITE_API_URL=https://<your-api>`, deploy. SPA routing is preconfigured (`vercel.json`, `public/_redirects`). On the backend, set `APP_CORS_ALLOWED_ORIGINS=https://<your-frontend>`.

**Docker:** deploy the `Dockerfile` anywhere and set `API_UPSTREAM` to your API's URL. Nginx proxies `/api`, so no CORS setup is needed.

**No backend?** Build with `VITE_USE_MOCK=true` for a static demo.

---

## 🛠 Troubleshooting

| Problem | Fix |
|---|---|
| Pages show "Something went wrong: … 500/502" or `Failed to fetch` | The backend isn't running on :8080. Start it, or use `npm run dev:mock` |
| `Port 5173 is in use` | Vite picks the next free port; check the terminal. Remember the backend's CORS only allows 5173 by default (the proxy makes this irrelevant in dev) |
| Refreshing `/workouts/3` gives 404 in production | The host needs an SPA fallback to `index.html` (already set up for Nginx, Vercel and Netlify) |
| Docker: `502 Bad Gateway` for `/api` on Linux | Firewall blocks containers → host. Use `compose.fullstack.yaml` or `npm run dev` |
| Effects/logs run twice in dev | That's `<StrictMode>`; see docs/05 |
| `npm ci` fails | Delete `node_modules` and run `npm install`; check `node -v` (22+) |

---

## 📚 Further reading

- [react.dev/learn](https://react.dev/learn), the official docs. Most lessons here link into it
- [react.dev: You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
- [React Router docs](https://reactrouter.com/home) · [Vite guide](https://vite.dev/guide/) · [Vitest](https://vitest.dev/) · [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) · [React TypeScript cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Full Stack Open](https://fullstackopen.com/en/) · [roadmap.sh/react](https://roadmap.sh/react)

---

Made for learning. Fork it, break it, fix it. 💪
