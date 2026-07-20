function normalizeBaseUrl(value: string | undefined) {
  const baseUrl = value?.trim() || '/api'
  return baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
}

const configuredApiBaseUrl: unknown = import.meta.env.VITE_API_BASE_URL

export const env = Object.freeze({
  apiBaseUrl: normalizeBaseUrl(
    typeof configuredApiBaseUrl === 'string' ? configuredApiBaseUrl : undefined,
  ),
})
