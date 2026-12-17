import { FEATURE_FLAGS } from '#/constants/env'

// Half-finished sections ship switched off; turn them on with an environment variable.
export const FEATURES = {
  newsletter: FEATURE_FLAGS.includes('newsletter'),
  // Division pages are live; VITE_FEATURES="no-divisions" puts them back to "coming soon".
  divisions: !FEATURE_FLAGS.includes('no-divisions'),
} as const
