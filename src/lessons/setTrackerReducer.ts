/*
 * A REDUCER is a pure function: (currentState, action) => newState.
 * No API calls, no randomness, no mutation. (That's why the random set `id` is created in the
 * event handler and passed IN with the action, not generated here.)
 * Same input, same output, which makes it trivial
 * to test (see setTrackerReducer.test.ts).
 */

export type LoggedSet = { id: string; reps: number; weightKg: number }

export type SetTrackerState = {
  exercise: string
  sets: LoggedSet[]
}

export type SetTrackerAction =
  | { type: 'renamed'; exercise: string }
  | { type: 'set_added'; id: string; reps: number; weightKg: number }
  | { type: 'set_removed'; id: string }
  | { type: 'reset' }

export const initialSetTrackerState: SetTrackerState = { exercise: 'Squat', sets: [] }

export function setTrackerReducer(state: SetTrackerState, action: SetTrackerAction): SetTrackerState {
  switch (action.type) {
    case 'renamed':
      return { ...state, exercise: action.exercise }
    case 'set_added':
      return {
        ...state,
        sets: [...state.sets, { id: action.id, reps: action.reps, weightKg: action.weightKg }],
      }
    case 'set_removed':
      return { ...state, sets: state.sets.filter((set) => set.id !== action.id) }
    case 'reset':
      return initialSetTrackerState
  }
}

export const totalVolume = (state: SetTrackerState) =>
  state.sets.reduce((sum, set) => sum + set.reps * set.weightKg, 0)
