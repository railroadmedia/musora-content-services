import { HeaderProvider } from '../interfaces/HeaderProvider'
import { globalConfig } from '../../../services/config.js'
import { getAnonymousId } from '../../../services/feature-flags/anonymous-id'

export class DefaultHeaderProvider implements HeaderProvider {
  getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    }

    // Handle timezone
    if (globalConfig.localTimezoneString) {
      headers['M-Client-Timezone'] = globalConfig.localTimezoneString
    }

    if (globalConfig.isMA) {
      headers['X-Client-Platform'] = 'mobile'
    }

    const anonymousId = getAnonymousId()
    if (anonymousId) {
      headers['X-Anonymous-Id'] = anonymousId
    }

    return headers
  }
}
