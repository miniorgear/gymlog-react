import { Link } from 'react-router'

export function HomePage() {
  return (
    <section>
      <h1>Gymlog</h1>
      <p>
        A small workout log built to <strong>learn React</strong>. Log workouts, add exercises, and track your
        personal records. Then open the code and see how each screen works.
      </p>
      <div className="grid">
        <Link to="/workouts" className="card tile">
          <h3>📋 Workouts</h3>
          <p className="muted">Lists, forms, fetching data, routing</p>
        </Link>
        <Link to="/records" className="card tile">
          <h3>🏆 Records</h3>
          <p className="muted">Derived data, sorting, useMemo</p>
        </Link>
        <Link to="/lessons" className="card tile">
          <h3>🧪 Lessons</h3>
          <p className="muted">Interactive demos: state, lifecycle, refs, context, reducers…</p>
        </Link>
      </div>
    </section>
  )
}
