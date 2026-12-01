import { useMemo, useState } from 'react'
import { api } from '../api'
import { ErrorMessage, Loading } from '../components/Status'
import { Weight } from '../components/Weight'
import { useFetch } from '../hooks/useFetch'

type SortBy = 'name' | 'weight'

// Defined OUTSIDE the component, so it's the same function on every render.
// No useCallback needed. (Compare with WorkoutsPage, where it depends on `page`.)
const loadRecords = (signal: AbortSignal) => api.personalRecords(signal)

export function RecordsPage() {
  const { data, error, loading, reload } = useFetch(loadRecords)
  const [sortBy, setSortBy] = useState<SortBy>('weight')
  const [search, setSearch] = useState('')

  // DERIVED DATA: don't store "the sorted, filtered list" in state; compute it from what
  // you have. useMemo caches the result until `data`, `sortBy` or `search` change.
  const visible = useMemo(() => {
    const filtered = (data ?? []).filter((r) => r.exerciseName.toLowerCase().includes(search.toLowerCase()))
    return filtered.sort((a, b) =>
      sortBy === 'name' ? a.exerciseName.localeCompare(b.exerciseName) : b.maxWeightKg - a.maxWeightKg,
    )
  }, [data, sortBy, search])

  return (
    <section>
      <h1>Personal records</h1>
      <p className="muted">Heaviest weight per exercise, counting completed exercises only.</p>

      <div className="row">
        <input placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortBy)}>
          <option value="weight">Heaviest first</option>
          <option value="name">A → Z</option>
        </select>
      </div>

      {loading && !data && <Loading />}
      {error && <ErrorMessage error={error} onRetry={reload} />}

      <ol className="list">
        {visible.map((record, index) => (
          <li key={record.exerciseName} className="card row-between">
            <span>
              {index === 0 && sortBy === 'weight' ? '🥇 ' : ''}
              <strong>{record.exerciseName}</strong>
              <span className="muted"> · logged {record.timesLogged}×</span>
            </span>
            {record.maxWeightKg > 0 ? (
              <Weight kg={record.maxWeightKg} />
            ) : (
              <span className="muted">body weight</span>
            )}
          </li>
        ))}
      </ol>
      {data && visible.length === 0 && <p className="muted">Nothing matches “{search}”.</p>}
    </section>
  )
}
