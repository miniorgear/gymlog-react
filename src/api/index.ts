import { httpApi } from './httpApi'
import { mockApi } from './mockApi'
import type { GymlogApi } from './types'

export { ApiError } from './types'
export type { GymlogApi } from './types'

/** true when started with `npm run dev:mock` (reads .env.mock). */
export const usingMock = import.meta.env.VITE_USE_MOCK === 'true'

/** The one API object the whole app uses. */
export const api: GymlogApi = usingMock ? mockApi : httpApi
