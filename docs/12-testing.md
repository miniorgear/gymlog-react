# 12 · Testing

> Level 3 · Fresher · Code: every `*.test.ts(x)` file, `src/test/setup.ts`, `vite.config.ts` (`test:` section)

```bash
npm test            # watch mode: re-runs tests as you save
npm run test:run    # run once (what CI does)
```

VS Code: install the **Vitest** extension and use the Testing panel (flask icon).

## Tools

| Tool | Role |
|---|---|
| [Vitest](https://vitest.dev/) | Test runner (`describe`, `it`, `expect`, `vi.fn`, `vi.mock`); uses the Vite config |
| jsdom | A fake browser DOM in Node |
| [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) | `render`, `screen`, `renderHook` |
| user-event | Realistic clicks and typing |
| jest-dom | Matchers like `toBeInTheDocument()`, `toHaveTextContent()` |

## The tests in this repo, easiest first

| File | What it shows |
|---|---|
| `src/utils.test.ts` | Pure function: no React at all |
| `src/lessons/setTrackerReducer.test.ts` | A reducer: plain function calls |
| `src/hooks/useLocalStorage.test.ts` | A hook: `renderHook` + `act` |
| `src/components/ExerciseCard.test.tsx` | A component: render, find by text/role, click, assert the callback |
| `src/pages/WorkoutsPage.test.tsx` | A page with a **mocked API** (`vi.mock`): loading → data, and the error state |

## The philosophy: test like a user

Find elements the way a user would: by **role** and **text** (`getByRole('button', { name: 'Mark done' })`), not by CSS classes or component internals. Then refactoring doesn't break tests, and you get accessibility checks for free.

| Query | When |
|---|---|
| `getBy...` | Must exist now (throws otherwise) |
| `queryBy...` | Might not exist (`expect(...).not.toBeInTheDocument()`) |
| `findBy...` | Will appear **later** (async data); returns a promise |

## Gotcha we hit while writing these

`beforeEach(() => mock.mockReset())` **returns** the mock, and Vitest treats a returned function as a teardown, so it called the mock again after the test. Use braces: `beforeEach(() => { mock.mockReset() })`.

## Try it

1. Test `RecordsPage`: mock `api.personalRecords`, type in the search box, assert the filtering.
2. Test `ExerciseForm` shows the server's field errors (mock `onSubmit` to reject with an `ApiError`).
3. Test the 404 page by rendering `<App />` inside `<MemoryRouter initialEntries={['/nope']}>`.

## Further reading

- [Vitest guide](https://vitest.dev/guide/)
- [Testing Library: Guiding principles](https://testing-library.com/docs/guiding-principles)
- [Testing Library: Which query should I use?](https://testing-library.com/docs/queries/about#priority)
- [Kent C. Dodds: Common mistakes with React Testing Library](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Playwright](https://playwright.dev/) (end-to-end tests in a real browser: the next step)
