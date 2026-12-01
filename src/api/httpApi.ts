import type { GymlogApi } from './types'
import { ApiError } from './types'

/*
 * Where is the API?
 *  - In development, VITE_API_URL is empty, so we call "/api/..." on the Vite dev server,
 *    which PROXIES it to http://localhost:8080 (see vite.config.ts). No CORS needed.
 *  - In production you build with VITE_API_URL=https://your-api.example.com
 *
 * Variables prefixed with VITE_ are inlined into the bundle at BUILD time.
 * Never put secrets in them: anyone can read them in the browser.
 */
const BASE_URL = import.meta.env.VITE_API_URL ?? ''

/** A tiny wrapper around fetch(): JSON in, JSON out, errors as ApiError. */
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(BASE_URL + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  })

  // fetch() does NOT throw on 404 or 500. Only on network errors. We have to check.
  if (!response.ok) {
    const problem = await response.json().catch(() => ({}))
    throw new ApiError(
      response.status,
      problem.detail ?? `Request failed with status ${response.status}`,
      problem.errors,
    )
  }

  // 204 No Content has no body to parse.
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const httpApi: GymlogApi = {
  listWorkouts: (page, size, signal) =>
    request(`/api/workouts?page=${page}&size=${size}&sort=workoutDate,desc`, { signal }),

  getWorkout: (id, signal) => request(`/api/workouts/${id}`, { signal }),

  createWorkout: (body) => request('/api/workouts', { method: 'POST', body: JSON.stringify(body) }),

  deleteWorkout: (id) => request(`/api/workouts/${id}`, { method: 'DELETE' }),

  addExercise: (workoutId, body) =>
    request(`/api/workouts/${workoutId}/exercises`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  setExerciseCompleted: (id, completed) =>
    request(`/api/exercises/${id}/completed`, {
      method: 'PATCH',
      body: JSON.stringify({ completed }),
    }),

  deleteExercise: (id) => request(`/api/exercises/${id}`, { method: 'DELETE' }),

  personalRecords: (signal) => request('/api/exercises/personal-records', { signal }),
}
