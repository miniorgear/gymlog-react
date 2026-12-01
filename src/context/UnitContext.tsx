import { createContext, useContext, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

/*
 * CONTEXT: share a value with ANY component below the provider, without passing props through
 * every level ("prop drilling"). Here: does the user want kilograms or pounds?
 *
 *   <UnitProvider>              <- wraps the whole app in main.tsx
 *     ... any depth ...
 *       const { unit } = useUnit()
 *
 * Read: docs/07-context-and-lifting-state.md
 */

export type WeightUnit = 'kg' | 'lb'

type UnitContextValue = {
  unit: WeightUnit
  toggleUnit: () => void
}

const UnitContext = createContext<UnitContextValue | null>(null)

export function UnitProvider({ children }: { children: ReactNode }) {
  const [unit, setUnit] = useLocalStorage<WeightUnit>('gymlog.unit', 'kg')
  const toggleUnit = () => setUnit((current) => (current === 'kg' ? 'lb' : 'kg'))

  return <UnitContext.Provider value={{ unit, toggleUnit }}>{children}</UnitContext.Provider>
}

// eslint-disable-next-line react/only-export-components -- a hook next to its provider is the usual pattern
export function useUnit(): UnitContextValue {
  const value = useContext(UnitContext)
  if (!value) throw new Error('useUnit() must be used inside <UnitProvider>')
  return value
}
