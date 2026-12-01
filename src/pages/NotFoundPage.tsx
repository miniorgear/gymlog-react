import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section>
      <h1>404</h1>
      <p>
        This page skipped leg day. <Link to="/">Go home</Link>
      </p>
    </section>
  )
}
