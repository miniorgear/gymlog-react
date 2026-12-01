import { NavLink, Outlet } from 'react-router'
import { usingMock } from '../api'
import { useUnit } from '../context/UnitContext'

/**
 * The frame around every page. <Outlet /> is where React Router renders the matched child
 * route (see App.tsx). NavLink is a link that knows whether it's the active page.
 */
export function Layout() {
  const { unit, toggleUnit } = useUnit()

  return (
    <>
      <header className="topbar">
        <NavLink to="/" className="brand">
          🏋️ Gymlog
        </NavLink>
        <nav>
          <NavLink to="/workouts">Workouts</NavLink>
          <NavLink to="/records">Records</NavLink>
          <NavLink to="/lessons">Lessons</NavLink>
        </nav>
        <button type="button" className="unit-toggle" onClick={toggleUnit} title="Switch units">
          {unit.toUpperCase()}
        </button>
      </header>
      {usingMock && (
        <p className="banner">Mock mode: data is fake and resets on reload (npm run dev:mock).</p>
      )}
      <main>
        <Outlet />
      </main>
    </>
  )
}
