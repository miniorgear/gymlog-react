// Runs before every test file (see `test.setupFiles` in vite.config.ts).
// Adds DOM matchers like expect(element).toBeInTheDocument() / toHaveTextContent().
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup() // unmount whatever the test rendered
  localStorage.clear()
})
