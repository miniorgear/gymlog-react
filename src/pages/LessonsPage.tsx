import { Link, useParams } from 'react-router'
import { LESSONS, type Level } from '../lessons'
import { NotFoundPage } from './NotFoundPage'

const REPO = 'https://github.com/training-gear/gymlog-react/blob/main'
const LEVELS: Level[] = ['Beginner', 'Junior', 'Fresher']

/** /lessons: every lesson, grouped by level. */
export function LessonsPage() {
  return (
    <section>
      <h1>Lessons</h1>
      <p className="muted">
        Each lesson is a small interactive demo. Open its source file next to the page, change something, and
        watch it hot-reload.
      </p>
      {LEVELS.map((level) => (
        <div key={level}>
          <h2>
            <span className={`level level-${level.toLowerCase()}`}>{level}</span>
          </h2>
          <ul className="list">
            {LESSONS.filter((lesson) => lesson.level === level).map((lesson) => (
              <li key={lesson.slug}>
                <Link to={`/lessons/${lesson.slug}`} className="card row-between">
                  <span>
                    <strong>{lesson.title}</strong>
                    <span className="muted"> · {lesson.summary}</span>
                  </span>
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

/** /lessons/:slug: one lesson. */
export function LessonPage() {
  const { slug } = useParams()
  const index = LESSONS.findIndex((lesson) => lesson.slug === slug)
  if (index === -1) return <NotFoundPage />

  const lesson = LESSONS[index]
  const next = LESSONS[index + 1]
  const { Component } = lesson

  return (
    <section>
      <Link to="/lessons" className="muted">
        ← All lessons
      </Link>
      <h1>{lesson.title}</h1>
      <p>
        <span className={`level level-${lesson.level.toLowerCase()}`}>{lesson.level}</span>{' '}
        <a href={`${REPO}/docs/${lesson.doc}`} target="_blank" rel="noreferrer">
          📖 Read the doc
        </a>{' '}
        ·{' '}
        <a href={`${REPO}/src/lessons/${lesson.source}`} target="_blank" rel="noreferrer">
          🧑‍💻 src/lessons/{lesson.source}
        </a>
      </p>

      {/* key={slug} remounts the demo when you switch lessons, resetting its state. */}
      <Component key={lesson.slug} />

      {next && (
        <p className="next">
          Next: <Link to={`/lessons/${next.slug}`}>{next.title} →</Link>
        </p>
      )}
    </section>
  )
}
