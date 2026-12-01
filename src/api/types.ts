import type {
  Exercise,
  ExerciseRequest,
  Page,
  PersonalRecord,
  Workout,
  WorkoutRequest,
  WorkoutSummary,
} from '../types'

/**
 * Everything the UI can ask the backend to do.
 *
 * Two implementations exist:
 *   - httpApi.ts -> talks to the real Spring Boot API with fetch()
 *   - mockApi.ts -> fake in-memory data, so you can learn React without running Java
 *
 * Components only know about THIS type, so they don't care which one is used.
 * (Same idea as dependency injection in the Spring Boot repo.)
 */
export type GymlogApi = {
  listWorkouts(page: number, size: number, signal?: AbortSignal): Promise<Page<WorkoutSummary>>
  getWorkout(id: number, signal?: AbortSignal): Promise<Workout>
  createWorkout(body: WorkoutRequest): Promise<Workout>
  deleteWorkout(id: number): Promise<void>
  addExercise(workoutId: number, body: ExerciseRequest): Promise<Exercise>
  setExerciseCompleted(id: number, completed: boolean): Promise<Exercise>
  deleteExercise(id: number): Promise<void>
  personalRecords(signal?: AbortSignal): Promise<PersonalRecord[]>
}

/**
 * Thrown when the API answers with an error status. The Spring Boot API sends a
 * ProblemDetail body: { title, status, detail, errors?: { field: message } }
 */
export class ApiError extends Error {
  readonly status: number
  readonly fieldErrors: Record<string, string>

  constructor(status: number, message: string, fieldErrors: Record<string, string> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}
