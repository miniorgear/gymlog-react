/*
 * TypeScript types that mirror the JSON returned by the Spring Boot API
 * (see gymlog-spring-boot/src/main/java/.../dto). If the API changes, change these.
 *
 * `type` vs `interface`: both describe object shapes. We use `type` everywhere for consistency.
 */

export type MuscleGroup = 'CHEST' | 'BACK' | 'LEGS' | 'SHOULDERS' | 'ARMS' | 'CORE' | 'CARDIO'

export const MUSCLE_GROUPS: MuscleGroup[] = ['CHEST', 'BACK', 'LEGS', 'SHOULDERS', 'ARMS', 'CORE', 'CARDIO']

export type Exercise = {
  id: number
  workoutId: number
  name: string
  muscleGroup: MuscleGroup
  sets: number
  reps: number
  weightKg: number
  volumeKg: number
  completed: boolean
  version: number
}

/** One row in the workout list. */
export type WorkoutSummary = {
  id: number
  name: string
  workoutDate: string // ISO date, e.g. "2026-12-01"
  exerciseCount: number
  totalVolumeKg: number
}

/** A full workout, with its exercises. */
export type Workout = {
  id: number
  name: string
  workoutDate: string
  notes: string | null
  totalVolumeKg: number
  exercises: Exercise[]
}

export type PersonalRecord = {
  exerciseName: string
  maxWeightKg: number
  timesLogged: number
}

export type Page<T> = {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

// ---- Request bodies (what we SEND) ----

export type WorkoutRequest = {
  name: string
  workoutDate?: string
  notes?: string
}

export type ExerciseRequest = {
  name: string
  muscleGroup: MuscleGroup
  sets: number
  reps: number
  weightKg: number
  completed?: boolean
}
