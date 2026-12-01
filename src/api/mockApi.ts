import type { Exercise, Workout } from '../types'
import type { GymlogApi } from './types'
import { ApiError } from './types'

/*
 * A fake backend that lives in memory. Used when VITE_USE_MOCK=true (`npm run dev:mock`).
 * Data resets when you reload the page. It mimics the real API closely enough to learn with,
 * including a small delay so you can SEE loading states.
 */

const DELAY_MS = 400
const sleep = () => new Promise((resolve) => setTimeout(resolve, DELAY_MS))

const daysAgo = (days: number) => {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString().slice(0, 10)
}

let nextId = 100
let exercises: Exercise[] = []
let workouts: Omit<Workout, 'exercises' | 'totalVolumeKg'>[] = []

function seed() {
  workouts = [
    { id: 1, name: 'Push day', workoutDate: daysAgo(6), notes: 'Felt strong on bench' },
    { id: 2, name: 'Pull day', workoutDate: daysAgo(4), notes: null },
    { id: 3, name: 'Leg day', workoutDate: daysAgo(2), notes: 'Do not skip leg day' },
  ]
  exercises = [
    ex(1, 1, 'Bench Press', 'CHEST', 5, 5, 80, true),
    ex(2, 1, 'Overhead Press', 'SHOULDERS', 3, 8, 40, true),
    ex(3, 2, 'Deadlift', 'BACK', 3, 5, 120, true),
    ex(4, 2, 'Pull-up', 'BACK', 4, 8, 0, true),
    ex(5, 3, 'Squat', 'LEGS', 5, 5, 100, true),
    ex(6, 3, 'Romanian Deadlift', 'LEGS', 3, 8, 80, false),
  ]
}

function ex(
  id: number,
  workoutId: number,
  name: string,
  muscleGroup: Exercise['muscleGroup'],
  sets: number,
  reps: number,
  weightKg: number,
  completed: boolean,
): Exercise {
  return {
    id,
    workoutId,
    name,
    muscleGroup,
    sets,
    reps,
    weightKg,
    volumeKg: sets * reps * weightKg,
    completed,
    version: 0,
  }
}

const exercisesOf = (workoutId: number) => exercises.filter((e) => e.workoutId === workoutId)
const volumeOf = (list: Exercise[]) => list.reduce((sum, e) => sum + e.volumeKg, 0)

function findWorkout(id: number): Workout {
  const workout = workouts.find((w) => w.id === id)
  if (!workout) throw new ApiError(404, `Workout with id ${id} not found`)
  const list = exercisesOf(id)
  return { ...workout, exercises: list, totalVolumeKg: volumeOf(list) }
}

seed()

export const mockApi: GymlogApi = {
  async listWorkouts(page, size) {
    await sleep()
    const sorted = [...workouts].sort((a, b) => b.workoutDate.localeCompare(a.workoutDate))
    const content = sorted.slice(page * size, page * size + size).map((w) => ({
      id: w.id,
      name: w.name,
      workoutDate: w.workoutDate,
      exerciseCount: exercisesOf(w.id).length,
      totalVolumeKg: volumeOf(exercisesOf(w.id)),
    }))
    return {
      content,
      page,
      size,
      totalElements: workouts.length,
      totalPages: Math.ceil(workouts.length / size),
    }
  },

  async getWorkout(id) {
    await sleep()
    return findWorkout(id)
  },

  async createWorkout(body) {
    await sleep()
    if (!body.name.trim()) throw new ApiError(400, 'Validation failed', { name: 'must not be blank' })
    const workout = {
      id: nextId++,
      name: body.name,
      workoutDate: body.workoutDate || daysAgo(0),
      notes: body.notes || null,
    }
    workouts.push(workout)
    return findWorkout(workout.id)
  },

  async deleteWorkout(id) {
    await sleep()
    findWorkout(id)
    workouts = workouts.filter((w) => w.id !== id)
    exercises = exercises.filter((e) => e.workoutId !== id)
  },

  async addExercise(workoutId, body) {
    await sleep()
    findWorkout(workoutId)
    const created = ex(
      nextId++,
      workoutId,
      body.name,
      body.muscleGroup,
      body.sets,
      body.reps,
      body.weightKg,
      body.completed ?? false,
    )
    exercises.push(created)
    return created
  },

  async setExerciseCompleted(id, completed) {
    await sleep()
    const existing = exercises.find((e) => e.id === id)
    if (!existing) throw new ApiError(404, `Exercise with id ${id} not found`)
    const updated = { ...existing, completed, version: existing.version + 1 }
    exercises = exercises.map((e) => (e.id === id ? updated : e))
    return updated
  },

  async deleteExercise(id) {
    await sleep()
    exercises = exercises.filter((e) => e.id !== id)
  },

  async personalRecords() {
    await sleep()
    const best = new Map<string, { max: number; count: number }>()
    for (const e of exercises.filter((x) => x.completed)) {
      const current = best.get(e.name) ?? { max: 0, count: 0 }
      best.set(e.name, { max: Math.max(current.max, e.weightKg), count: current.count + 1 })
    }
    return [...best.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([exerciseName, { max, count }]) => ({ exerciseName, maxWeightKg: max, timesLogged: count }))
  },
}
