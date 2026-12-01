/// <reference types="vite/client" />

// Tells TypeScript which VITE_ variables exist (see .env.* files).
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_USE_MOCK?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
