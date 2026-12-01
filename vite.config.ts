/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,
    // DEV PROXY: the browser calls http://localhost:5173/api/workouts and Vite forwards it to
    // the Spring Boot API. Same origin for the browser, so no CORS issues in development.
    // Backend on another port? API_PROXY_TARGET=http://localhost:8081 npm run dev
    proxy: {
      '/api': process.env.API_PROXY_TARGET ?? 'http://localhost:8080',
    },
  },

  // Vitest (unit/component tests) reads its config from here too.
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
})
