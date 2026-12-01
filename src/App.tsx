import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { LessonPage, LessonsPage } from './pages/LessonsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { RecordsPage } from './pages/RecordsPage'
import { WorkoutDetailPage } from './pages/WorkoutDetailPage'
import { WorkoutsPage } from './pages/WorkoutsPage'

/**
 * ROUTING: which component shows for which URL.
 * Routes nested inside <Route element={<Layout />}> render inside Layout's <Outlet />.
 * Read: docs/08-fetching-data-and-routing.md
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="workouts" element={<WorkoutsPage />} />
        <Route path="workouts/:id" element={<WorkoutDetailPage />} />
        <Route path="records" element={<RecordsPage />} />
        <Route path="lessons" element={<LessonsPage />} />
        <Route path="lessons/:slug" element={<LessonPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
