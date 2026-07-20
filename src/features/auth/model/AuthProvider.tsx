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
    retry: false,
    staleTime: Number.POSITIVE_INFINITY,
  })

  const signOut = useCallback(() => {
    clearSessionCredential()
    setCredential(null)
    queryClient.removeQueries({ queryKey: currentUserQueryKey })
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
    if (!credential) {
      return undefined
    }

    const remainingTime = Math.max(credential.expiresAt - Date.now(), 0)
    const timeoutId = window.setTimeout(signOut, remainingTime)

    return () => window.clearTimeout(timeoutId)
  }, [credential, signOut])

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
      signIn,
      signOut,
    }),
    [currentUserQuery.data, signIn, signOut, status],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
