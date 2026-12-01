import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { UnitProvider } from '../context/UnitContext'
import type { Exercise } from '../types'
import { ExerciseCard } from './ExerciseCard'

const squat: Exercise = {
  id: 1,
  workoutId: 1,
  name: 'Squat',
  muscleGroup: 'LEGS',
  sets: 5,
  reps: 5,
  weightKg: 100,
  volumeKg: 2500,
  completed: false,
  version: 0,
}

// COMPONENT TEST: render it, then find things the way a USER would (by text, role, label),
// not by CSS class or internal state. That's the React Testing Library philosophy.
describe('ExerciseCard', () => {
  it('shows the exercise details', () => {
    render(<ExerciseCard exercise={squat} />, { wrapper: UnitProvider })

    expect(screen.getByText('Squat')).toBeInTheDocument()
    expect(screen.getByText('LEGS')).toBeInTheDocument()
    expect(screen.getByText('100 kg')).toBeInTheDocument()
  })

  it('calls onToggle when the button is clicked', async () => {
    const onToggle = vi.fn() // a "spy" function that records its calls
    render(<ExerciseCard exercise={squat} onToggle={onToggle} />, { wrapper: UnitProvider })

    await userEvent.click(screen.getByRole('button', { name: 'Mark done' }))

    expect(onToggle).toHaveBeenCalledWith(squat)
  })

  it('hides buttons when no callbacks are given', () => {
    render(<ExerciseCard exercise={squat} />, { wrapper: UnitProvider })
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
