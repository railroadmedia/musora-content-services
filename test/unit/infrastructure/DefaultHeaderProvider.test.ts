import { DefaultHeaderProvider } from '../../../src/infrastructure/http/providers/DefaultHeaderProvider'
import { globalConfig } from '../../../src/services/config.js'
import { getAnonymousId } from '../../../src/services/feature-flags/anonymous-id'
jest.mock('../../../src/services/config.js', () => ({
  globalConfig: {
    localTimezoneString: null,
    isMA: false,
  }
}))
jest.mock('../../../src/services/feature-flags/anonymous-id', () => ({
  getAnonymousId: jest.fn(() => null),
}))
describe('DefaultHeaderProvider', () => {
  let provider: DefaultHeaderProvider
  beforeEach(() => {
    provider = new DefaultHeaderProvider()
    globalConfig.localTimezoneString = null
    globalConfig.isMA = false
    ;(getAnonymousId as jest.Mock).mockReturnValue(null)
  })
  test('always includes Content-Type and Accept headers', () => {
    const headers = provider.getHeaders()
    expect(headers['Content-Type']).toBe('application/json')
    expect(headers['Accept']).toBe('application/json')
  })
  test('adds M-Client-Timezone header when localTimezoneString is set', () => {
    globalConfig.localTimezoneString = 'America/Vancouver'
    const headers = provider.getHeaders()
    expect(headers['M-Client-Timezone']).toBe('America/Vancouver')
  })
  test('omits M-Client-Timezone header when localTimezoneString is not set', () => {
    const headers = provider.getHeaders()
    expect(headers['M-Client-Timezone']).toBeUndefined()
  })
  test('adds X-Client-Platform header when isMA is true', () => {
    globalConfig.isMA = true
    const headers = provider.getHeaders()
    expect(headers['X-Client-Platform']).toBe('mobile')
  })
  test('omits X-Client-Platform header when isMA is false', () => {
    const headers = provider.getHeaders()
    expect(headers['X-Client-Platform']).toBeUndefined()
  })
  test('adds X-Anonymous-Id header when an anonymous id is loaded', () => {
    ;(getAnonymousId as jest.Mock).mockReturnValue('9b2f6c1e-4d3a-4f8b-9c7e-2a1d5e6f7a8b')
    const headers = provider.getHeaders()
    expect(headers['X-Anonymous-Id']).toBe('9b2f6c1e-4d3a-4f8b-9c7e-2a1d5e6f7a8b')
  })
  test('omits X-Anonymous-Id header when no anonymous id is loaded', () => {
    const headers = provider.getHeaders()
    expect(headers['X-Anonymous-Id']).toBeUndefined()
  })
})
