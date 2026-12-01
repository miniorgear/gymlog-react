import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '../api'
import { UnitProvider } from '../context/UnitContext'
import { WorkoutsPage } from './WorkoutsPage'

// Replace the real API module with a fake, so the test never touches the network.
vi.mock('../api', () => ({
  usingMock: false,
  ApiError: class extends Error {},
  api: { listWorkouts: vi.fn(), createWorkout: vi.fn() },
}))

function renderPage() {
  render(
    <MemoryRouter>
      <UnitProvider>
        <WorkoutsPage />
      </UnitProvider>
    </MemoryRouter>,
  )
}

// PAGE TEST with a mocked API: loading state, then data.
describe('WorkoutsPage', () => {
  // Braces matter: if beforeEach's callback RETURNS a function, Vitest runs it as a teardown.
  beforeEach(() => {
    vi.mocked(api.listWorkouts).mockReset()
  })

  it('shows loading, then the workouts', async () => {
    vi.mocked(api.listWorkouts).mockResolvedValue({
      content: [{ id: 1, name: 'Leg day', workoutDate: '2026-12-01', exerciseCount: 3, totalVolumeKg: 4420 }],
      page: 0,
      size: 5,
      totalElements: 1,
      totalPages: 1,
    })

    renderPage()

    expect(screen.getByRole('status')).toHaveTextContent('Loading')
    // findBy* waits (up to 1s) for the element to appear: perfect for async data.
    expect(await screen.findByText('Leg day')).toBeInTheDocument()
    expect(screen.getByText(/3 exercises/)).toBeInTheDocument()
  })

  it('shows an error message when the API fails', async () => {
    vi.mocked(api.listWorkouts).mockRejectedValue(new Error('Network down'))

    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent('Network down')
  })
})
