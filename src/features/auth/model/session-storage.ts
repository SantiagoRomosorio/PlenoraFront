import type { SessionCredential } from './auth-types'

const SESSION_STORAGE_KEY = 'ecommerce.auth.session'

function isSessionCredential(value: unknown): value is SessionCredential {
  if (!value || typeof value !== 'object') {
    return false
  }

  const candidate = value as Record<string, unknown>

  return (
    typeof candidate.accessToken === 'string' &&
    candidate.accessToken.length > 0 &&
    candidate.tokenType === 'Bearer' &&
    typeof candidate.expiresAt === 'number'
  )
}

export function readSessionCredential(): SessionCredential | null {
  const rawSession = sessionStorage.getItem(SESSION_STORAGE_KEY)

  if (!rawSession) {
    return null
  }

  try {
    const credential: unknown = JSON.parse(rawSession)

    if (!isSessionCredential(credential) || credential.expiresAt <= Date.now()) {
      clearSessionCredential()
      return null
    }

    return credential
  } catch {
    clearSessionCredential()
    return null
  }
}

export function writeSessionCredential(credential: SessionCredential) {
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(credential))
}

export function clearSessionCredential() {
  sessionStorage.removeItem(SESSION_STORAGE_KEY)
}
