/**
 * @module Config
 */

import './types.js'

/** @type {Config} */
export let globalConfig = {
  sanityConfig: {},
  railcontentConfig: {},
  sessionConfig: {},
  sessionUser: null,
  localStorage: null,
  isMA: false,
  localTimezoneString: null, // In format: America/Vancouver
  permissionsVersion: 'v2', // 'v1' or 'v2'
}

/**
 * Exported functions that are excluded from index generation.
 *
 * @type {string[]}
 */
const excludeFromGeneratedIndex = []

/**
 * @param {*} target
 * @param {*} source
 * @returns {*}
 */
function deepMerge(target, source) {
  if (source === undefined) return target
  if (typeof source !== 'object' || source === null || Array.isArray(source)) return source

  const merged = { ...target }
  for (const key of Object.keys(source)) {
    merged[key] = deepMerge(target?.[key], source[key])
  }
  return merged
}

/**
 * Initializes the service with the given configuration.
 * This function must be called before using any other functions in this library.
 * Each call replaces the prior config wholesale - pass the full config every time.
 * For a partial update to just the session (e.g. userId resolving after boot),
 * use {@link updateSessionConfig} instead.
 * Automatically initializes award definitions with 24-hour cache in the background.
 *
 * @param {Config} config - Configuration object containing API settings.
 *
 * @example Web Application
 * initializeService({
 *   sanityConfig: {
 *     token: 'your-sanity-api-token',
 *     projectId: 'your-sanity-project-id',
 *     dataset: 'your-dataset-name',
 *     version: '2021-06-07',
 *     debug: true,
 *     useCachedAPI: false,
 *   },
 *   railcontentConfig: {
 *     token: 'your-user-api-token',
 *     userId: 'current-user-id',
 *     baseUrl: 'https://web-staging-one.musora.com',
 *     authToken: 'your-auth-token',
 *   },
 *   sessionConfig: {
 *     token: 'your-user-api-token',
 *     userId: 'current-user-id',
 *     authToken: 'your-auth-token',
 *   },
 *   baseUrl: 'https://web-staging-one.musora.com',
 *   localStorage: localStorage,
 *   isMA: false,
 *   permissionsVersion: 'v1', // Optional: 'v1' (default) or 'v2'
 *   appEnv: 'local'
 * });
 *
 * @example React Native Application
 * import AsyncStorage from '@react-native-async-storage/async-storage'
 *
 * initializeService({
 *   sanityConfig: { ... },
 *   railcontentConfig: { ... },
 *   sessionConfig: { ... },
 *   baseUrl: 'https://web-staging-one.musora.com',
 *   localStorage: AsyncStorage,
 *   isMA: true,
 *   localTimezoneString: '',
 *   permissionsVersion: 'v2',
 *   appEnv: 'local'
 * });
 */
export async function getMCSVersion() {
  try {
    const { MCS_VERSION } = await import('../version-info.js')
    return MCS_VERSION
  } catch {
    return null
  }
}

if (process.env.NODE_ENV === 'development') {
  getMCSVersion().then(v => v && console.log('[MCS] last tagged version:', v))
} else {
  getMCSVersion().then(v => v && console.log('[MCS] version:', v))
}

export function initializeService(config) {
  globalConfig.sanityConfig = config.sanityConfig
  globalConfig.railcontentConfig = config.railcontentConfig
  globalConfig.sessionConfig = config.sessionConfig || config.railcontentConfig
  globalConfig.baseUrl = config.baseUrl || config.railcontentConfig.baseUrl
  globalConfig.localStorage = config.localStorage
  globalConfig.isMA = config.isMA || false
  globalConfig.localTimezoneString = config.localTimezoneString || null
  globalConfig.permissionsVersion = config.permissionsVersion || 'v2'

  if (config.localStorage) {
    import('./awards/internal/award-definitions')
      .then(({ awardDefinitions }) => awardDefinitions.initialize())
      .catch(error => {
        console.error('Failed to initialize award definitions:', error)
      })
  }

  import('./feature-flags/anonymous-id')
    .then(({ loadAnonymousId }) => loadAnonymousId())
    .catch(error => {
      console.error('Failed to load the anonymous id:', error)
    })

  /*
   * Reset only. This runs again whenever the session changes, and one user must
   * never read the flags fetched for another.
   *
   * Nothing is prefetched: flags are held per brand and a brand is named by the
   * caller, so there is no one brand to fetch for here. The first read of a
   * brand fetches it, which also means a session that never asks about a flag
   * never sends a request.
   */
  import('./feature-flags')
    .then(({ featureFlags }) => featureFlags.reset())
    .catch(error => {
      console.error('Failed to initialize feature flags:', error)
    })
}

/**
 * Deep-merges partial session data (e.g. userId) into the existing sessionConfig
 * without touching any other part of globalConfig. Use this for reactive updates
 * (e.g. a watcher that re-syncs userId once a user resolves) instead of calling
 * initializeService again, since initializeService replaces sessionConfig wholesale.
 *
 * @param {*} sessionConfig
 */
export function updateSessionConfig(sessionConfig) {
  globalConfig.sessionConfig = deepMerge(globalConfig.sessionConfig, sessionConfig)
  globalConfig.railcontentConfig = deepMerge(globalConfig.railcontentConfig, sessionConfig)
}

export function initializeEnvVar(config) {
  globalConfig.appEnv = config.appEnv
}

export function setSessionUserData(userData) {
  globalConfig.sessionUser = userData || null
}
