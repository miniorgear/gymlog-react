import type { ComponentType } from 'react'
import { L01Components } from './L01Components'
import { L02StateAndEvents } from './L02StateAndEvents'
import { L03ListsAndConditionals } from './L03ListsAndConditionals'
import { L04Forms } from './L04Forms'
import { L05Lifecycle } from './L05Lifecycle'
import { L06Refs } from './L06Refs'
import { L07ContextAndLifting } from './L07ContextAndLifting'
import { L09CustomHooks } from './L09CustomHooks'
import { L10Reducer } from './L10Reducer'
import { L11Performance } from './L11Performance'

export type Level = 'Beginner' | 'Junior' | 'Fresher'

export type Lesson = {
  slug: string
  title: string
  level: Level
  summary: string
  doc: string // file in docs/
  source: string // file in src/lessons/
  Component: ComponentType
}

/** The lesson registry. LessonsPage and the router read from this list. */
export const LESSONS: Lesson[] = [
  {
    slug: 'components',
    title: 'Components, JSX and props',
    level: 'Beginner',
    summary: 'Functions that return UI. Props in, markup out.',
    doc: '01-components-and-props.md',
    source: 'L01Components.tsx',
    Component: L01Components,
  },
  {
    slug: 'state',
    title: 'State and events',
    level: 'Beginner',
    summary: 'useState, re-renders, updater functions, immutability.',
    doc: '02-state-and-events.md',
    source: 'L02StateAndEvents.tsx',
    Component: L02StateAndEvents,
  },
  {
    slug: 'lists',
    title: 'Lists, keys and conditionals',
    level: 'Beginner',
    summary: 'map(), why keys matter, &&, ternaries.',
    doc: '03-lists-and-conditionals.md',
    source: 'L03ListsAndConditionals.tsx',
    Component: L03ListsAndConditionals,
  },
  {
    slug: 'forms',
    title: 'Forms',
    level: 'Beginner',
    summary: 'Controlled vs uncontrolled inputs.',
    doc: '04-forms.md',
    source: 'L04Forms.tsx',
    Component: L04Forms,
  },
  {
    slug: 'lifecycle',
    title: 'Lifecycle and useEffect',
    level: 'Junior',
    summary: 'Mount, update, unmount, cleanup, StrictMode.',
    doc: '05-lifecycle-and-effects.md',
    source: 'L05Lifecycle.tsx',
    Component: L05Lifecycle,
  },
  {
    slug: 'refs',
    title: 'useRef',
    level: 'Junior',
    summary: 'DOM access and values that don’t re-render.',
    doc: '06-refs.md',
    source: 'L06Refs.tsx',
    Component: L06Refs,
  },
  {
    slug: 'context',
    title: 'Lifting state and context',
    level: 'Junior',
    summary: 'Sharing state between components.',
    doc: '07-context-and-lifting-state.md',
    source: 'L07ContextAndLifting.tsx',
    Component: L07ContextAndLifting,
  },
  {
    slug: 'custom-hooks',
    title: 'Custom hooks and data fetching',
    level: 'Fresher',
    summary: 'useFetch, useLocalStorage, race conditions.',
    doc: '09-custom-hooks.md',
    source: 'L09CustomHooks.tsx',
    Component: L09CustomHooks,
  },
  {
    slug: 'reducer',
    title: 'useReducer',
    level: 'Fresher',
    summary: 'Centralised, testable state transitions.',
    doc: '10-reducers.md',
    source: 'L10Reducer.tsx',
    Component: L10Reducer,
  },
  {
    slug: 'performance',
    title: 'Rendering and performance',
    level: 'Fresher',
    summary: 'memo, useMemo, useCallback, render counts.',
    doc: '11-performance.md',
    source: 'L11Performance.tsx',
    Component: L11Performance,
  },
]
