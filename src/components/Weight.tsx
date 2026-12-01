import { useUnit } from '../context/UnitContext'
import { formatWeight } from '../utils'

/** Shows a weight in the user's preferred unit. Reads the unit from context, not from props. */
export function Weight({ kg }: { kg: number }) {
  const { unit } = useUnit()
  return <span className="weight">{formatWeight(kg, unit)}</span>
}
