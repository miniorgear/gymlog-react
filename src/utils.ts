import type { WeightUnit } from './context/UnitContext'

const KG_TO_LB = 2.20462

/** formatWeight(100, 'lb') -> "220.5 lb". The API always uses kg; we convert for display only. */
export function formatWeight(kg: number, unit: WeightUnit): string {
  const value = unit === 'kg' ? kg : kg * KG_TO_LB
  return `${Number(value.toFixed(1)).toLocaleString()} ${unit}`
}

/** "2026-12-01" -> "Tue, Dec 1" in the user's locale. */
export function formatDate(isoDate: string): string {
  // Appending T00:00 makes the date local time; "2026-12-01" alone is parsed as UTC midnight.
  return new Date(`${isoDate}T00:00`).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}
