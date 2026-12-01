# 00 · Prerequisites

> Level 0 · Before you start

## JavaScript you'll see on every page

React is "just JavaScript", so these matter more than any React API:

| Feature | Example |
|---|---|
| `const` / `let`, arrow functions | `const double = (n) => n * 2` |
| Destructuring | `const { name, sets } = exercise` · `const [count, setCount] = useState(0)` |
| Spread | `{ ...form, name: 'Squat' }` · `[...list, item]` |
| Array methods | `list.map(...)`, `.filter(...)`, `.reduce(...)`, `.find(...)` |
| Template literals | `` `/api/workouts/${id}` `` |
| Ternary and `&&` | `done ? '✓' : 'Mark done'` · `error && <p>{error}</p>` |
| Modules | `import { api } from './api'` · `export function Weight() {}` |
| Promises, `async` / `await` | `const workout = await api.getWorkout(1)` |
| Optional chaining, `??` | `data?.content ?? []` |

## TypeScript in 2 minutes

TypeScript is JavaScript plus **types**: it catches typos and wrong props before you run anything.

```ts
type Exercise = { name: string; sets: number; completed: boolean }   // a shape
function ExerciseCard({ exercise }: { exercise: Exercise }) { ... }    // typed props
const [unit, setUnit] = useState<'kg' | 'lb'>('kg')                    // only these two values
```

You can learn it as you go: hover anything in VS Code to see its type. Red squiggles are your friend.

## Tools

| Tool | Check |
|---|---|
| [Node.js](https://nodejs.org/) 22 or 24 LTS (includes npm) | `node -v` |
| [VS Code](https://code.visualstudio.com/) + the recommended extensions | — |
| A Chromium browser + [React Developer Tools](https://react.dev/learn/react-developer-tools) | — |
| Docker Desktop (only for the Docker sections) | `docker --version` |

## Further reading

- [javascript.info](https://javascript.info/) (the best free modern JS tutorial)
- [react.dev: JavaScript in JSX with curly braces](https://react.dev/learn/javascript-in-jsx-with-curly-braces)
- [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React TypeScript cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [roadmap.sh/react](https://roadmap.sh/react)
