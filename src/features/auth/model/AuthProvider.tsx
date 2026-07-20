import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { getCurrentUser, login } from '@/features/auth/api/auth-api'
import { ApiError } from '@/shared/api/api-error'
import { AuthContext } from './auth-context'
import type {
  AuthContextValue,
} from './auth-context'
import type {
  LoginInput,
  SessionCredential,
} from './auth-types'
import {
  clearSessionCredential,
  readSessionCredential,
  writeSessionCredential,
} from './session-storage'

const currentUserQueryKey = ['auth', 'current-user'] as const

function shouldRetrySession(failureCount: number, error: Error) {
  return (
    failureCount < 2 &&
    error instanceof ApiError &&
    (error.status === 0 || error.status >= 500)
  )
}

export function AuthProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient()
  const [credential, setCredential] = useState<SessionCredential | null>(
    readSessionCredential,
  )

  const currentUserQuery = useQuery({
    queryKey: currentUserQueryKey,
    queryFn: () => {
      if (!credential) {
        throw new Error('A session credential is required')
      }

      return getCurrentUser(credential.accessToken)
    },
    enabled: credential !== null,
    retry: shouldRetrySession,
    retryDelay: (attempt) => Math.min(500 * 2 ** attempt, 2_000),
    staleTime: Number.POSITIVE_INFINITY,
  })

  const signOut = useCallback(() => {
    clearSessionCredential()
    setCredential(null)
    queryClient.clear()
  }, [queryClient])

  const sessionIsUnauthorized =
    currentUserQuery.error instanceof ApiError &&
    currentUserQuery.error.status === 401

  useEffect(() => {
    if (sessionIsUnauthorized) {
      clearSessionCredential()
    }
  }, [sessionIsUnauthorized])

  useEffect(() => {
    if (!credential || sessionIsUnauthorized) {
      return undefined
    }

    const remainingTime = Math.max(credential.expiresAt - Date.now(), 0)
    const timeoutId = window.setTimeout(signOut, remainingTime)

    return () => window.clearTimeout(timeoutId)
  }, [credential, sessionIsUnauthorized, signOut])

  const signIn = useCallback(
    async (input: LoginInput) => {
      const token = await login(input)
      const nextCredential: SessionCredential = {
        accessToken: token.accessToken,
        tokenType: token.tokenType,
        expiresAt: Date.now() + token.expiresInMinutes * 60_000,
      }
      const user = await getCurrentUser(nextCredential.accessToken)

      writeSessionCredential(nextCredential)
      queryClient.setQueryData(currentUserQueryKey, user)
      setCredential(nextCredential)

      return user
    },
    [queryClient],
  )

  const { refetch: refetchCurrentUser } = currentUserQuery
  const retrySession = useCallback(async () => {
    await refetchCurrentUser()
  }, [refetchCurrentUser])

  const status: AuthContextValue['status'] = credential
    ? sessionIsUnauthorized
      ? 'anonymous'
      : currentUserQuery.isPending
      ? 'loading'
      : currentUserQuery.data
        ? 'authenticated'
        : 'unavailable'
    : 'anonymous'

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      user: currentUserQuery.data ?? null,
      accessToken:
        credential && !sessionIsUnauthorized
          ? credential.accessToken
          : null,
      signIn,
      signOut,
      retrySession,
    }),
    [
      credential,
      currentUserQuery.data,
      retrySession,
      sessionIsUnauthorized,
      signIn,
      signOut,
      status,
    ],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
