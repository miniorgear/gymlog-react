# 13 · Build, Docker and deployment

> Level 3 · Fresher · Code: `Dockerfile`, `docker/nginx.conf.template`, `compose*.yaml`, `vercel.json`, `public/_redirects`, `.github/workflows/ci.yml`

## What `npm run build` produces

`tsc -b` type-checks (fails the build on type errors), then `vite build` writes **static files** to `dist/`: one `index.html` plus hashed JS/CSS in `dist/assets/`. That's the whole app: any static file host can serve it. Preview it locally with `npm run preview`.

## Environment variables

| Variable | Used | Notes |
|---|---|---|
| `VITE_API_URL` | Build time | API origin, e.g. `https://<your-api>.onrender.com`. Empty = same origin (`/api` proxied) |
| `VITE_USE_MOCK` | Build time | `true` = in-memory fake API |
| `API_PROXY_TARGET` | `npm run dev` only | Where Vite proxies `/api` (default `http://localhost:8080`) |
| `API_UPSTREAM` | Docker runtime | Where Nginx proxies `/api` |

## Docker

The `Dockerfile` is multi-stage: Node builds `dist/`, then a tiny Nginx image serves it, proxies `/api/` to `API_UPSTREAM`, and falls back to `index.html` for client-side routes.

```bash
docker compose up -d --build                           # web only, API expected on host :8080
docker compose -f compose.fullstack.yaml up -d --build # DB + API + web (repos side by side)
```

On Linux, if `docker compose up` gives **502 Bad Gateway**, a host firewall may be blocking containers from reaching `host.docker.internal`. Use `compose.fullstack.yaml`, or run `npm run dev`.

## Deploying

The backend must be deployed first (see `gymlog-spring-boot/docs/10-docker-and-deployment.md`), and its `APP_CORS_ALLOWED_ORIGINS` must include your frontend URL.

### Vercel or Netlify (static hosting, easiest)

1. Import the GitHub repo. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
2. Environment variable: `VITE_API_URL=https://<your-api-host>`.
3. Deploy. SPA routing is handled by `vercel.json` (Vercel) or `public/_redirects` (Netlify).
4. Set the backend's `APP_CORS_ALLOWED_ORIGINS=https://<your-frontend-host>`.

### Render (static site)

New → **Static Site** → build `npm ci && npm run build`, publish dir `dist`, env `VITE_API_URL`. Add a rewrite rule `/*` → `/index.html`.

### Docker anywhere (VPS, Railway, Render web service, Fly.io)

Deploy the `Dockerfile` and set `API_UPSTREAM` to the API's URL. Because Nginx proxies `/api`, the browser sees one origin and CORS doesn't come into it.

### Demo without a backend

Build with `VITE_USE_MOCK=true` and deploy anywhere static. Data lives in memory per visitor.

## CI

`.github/workflows/ci.yml` runs `lint`, `format:check`, `test:run`, `build` and a Docker build on every push and pull request.

## Further reading

- [Vite: Building for production](https://vite.dev/guide/build) · [Deploying a static site](https://vite.dev/guide/static-deploy)
- [Vite: Env variables and modes](https://vite.dev/guide/env-and-mode)
- [Vercel: Vite](https://vercel.com/docs/frameworks/frontend/vite) · [Netlify: Redirects and rewrites](https://docs.netlify.com/manage/routing/redirects/overview/) · [Render: Static sites](https://render.com/docs/static-sites)
- [Docker docs: Multi-stage builds](https://docs.docker.com/build/building/multi-stage/)
- [nginx Docker image: using environment variables](https://hub.docker.com/_/nginx)
