import { globalConfig } from '../config'

const STORAGE_KEY = 'musora-anonymous-id'
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const excludeFromGeneratedIndex = ['getAnonymousId', 'loadAnonymousId']

let anonymousId: string | null = null
let loading: Promise<void> | null = null

export function getAnonymousId(): string | null {
  return anonymousId
}

/**
 * Kept across login and logout: MPB moves a guest's flag assignments to the user
 * who first signs in with this id, and only rows no user owns yet, so a shared
 * device cannot hand one user's assignments to another.
 */
export function loadAnonymousId(): Promise<void> {
  loading ??= readOrCreate().finally(() => {
    loading = null
  })

  return loading
}

async function readOrCreate(): Promise<void> {
  if (anonymousId !== null || !globalConfig.localStorage) {
    return
  }

  try {
    const stored = await globalConfig.localStorage.getItem(STORAGE_KEY)

    if (typeof stored === 'string' && UUID_PATTERN.test(stored)) {
      anonymousId = stored
      return
    }

    const created = uuidV4()
    await globalConfig.localStorage.setItem(STORAGE_KEY, created)
    anonymousId = created
  } catch {
    // Storage blocked (private mode, cleared site data): requests go without the header.
  }
}

// ponytail: Math.random UUID because React Native has no crypto.randomUUID; fine for bucketing, not for secrets.
function uuidV4(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0
    return (char === 'x' ? random : (random & 0x3) | 0x8).toString(16)
  })
}
