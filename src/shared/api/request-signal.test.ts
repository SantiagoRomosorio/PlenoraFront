import { afterEach, describe, expect, it, vi } from 'vitest'
import { createRequestSignal } from './request-signal'

afterEach(() => {
  vi.useRealTimers()
})

describe('createRequestSignal', () => {
  it('aborts a request after the configured timeout', () => {
    vi.useFakeTimers()
    const request = createRequestSignal(undefined, 1_000)

    vi.advanceTimersByTime(1_000)

    expect(request.signal.aborted).toBe(true)
    expect(request.signal.reason).toMatchObject({ name: 'TimeoutError' })
    request.dispose()
  })

  it('forwards an external cancellation', () => {
    const externalController = new AbortController()
    const request = createRequestSignal(externalController.signal)

    externalController.abort('navigation changed')

    expect(request.signal.aborted).toBe(true)
    expect(request.signal.reason).toBe('navigation changed')
    request.dispose()
  })
})
