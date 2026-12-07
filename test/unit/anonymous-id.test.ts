import { LocalStorageMock } from '../localStorageMock'

const STORAGE_KEY = 'musora-anonymous-id'
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/

type Storage = { getItem: (key: string) => unknown; setItem: (key: string, value: string) => unknown }

function freshModule(storage: Storage): typeof import('../../src/services/feature-flags/anonymous-id') {
  let loaded!: typeof import('../../src/services/feature-flags/anonymous-id')
  jest.isolateModules(() => {
    require('../../src/services/config.js').globalConfig.localStorage = storage
    loaded = require('../../src/services/feature-flags/anonymous-id')
  })
  return loaded
}

describe('anonymous id', () => {
  let storage: LocalStorageMock

  beforeEach(() => {
    storage = new LocalStorageMock()
  })

  test('creates and stores a uuid v4 when none is stored', async () => {
    const { loadAnonymousId, getAnonymousId } = freshModule(storage)

    await loadAnonymousId()

    expect(getAnonymousId()).toMatch(UUID_V4)
    expect(storage.getItem(STORAGE_KEY)).toBe(getAnonymousId())
  })

  test('keeps the stored id across loads', async () => {
    await freshModule(storage).loadAnonymousId()
    const first = storage.getItem(STORAGE_KEY)

    const { loadAnonymousId, getAnonymousId } = freshModule(storage)
    await loadAnonymousId()

    expect(getAnonymousId()).toBe(first)
  })

  test('replaces a stored value that is not a uuid', async () => {
    storage.setItem(STORAGE_KEY, 'not-a-uuid')
    const { loadAnonymousId, getAnonymousId } = freshModule(storage)

    await loadAnonymousId()

    expect(getAnonymousId()).toMatch(UUID_V4)
    expect(storage.getItem(STORAGE_KEY)).toBe(getAnonymousId())
  })

  test('reads async storage', async () => {
    const id = '9b2f6c1e-4d3a-4f8b-9c7e-2a1d5e6f7a8b'
    const { loadAnonymousId, getAnonymousId } = freshModule({
      getItem: async () => id,
      setItem: async () => {},
    })

    await loadAnonymousId()

    expect(getAnonymousId()).toBe(id)
  })

  test('stays null when storage throws', async () => {
    const { loadAnonymousId, getAnonymousId } = freshModule({
      getItem: () => {
        throw new Error('blocked')
      },
      setItem: () => {},
    })

    await loadAnonymousId()

    expect(getAnonymousId()).toBeNull()
  })
})
