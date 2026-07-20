import type { PropsWithChildren } from 'react'
import { Navigate } from 'react-router'
import { SessionLoader } from '@/features/auth/components/SessionLoader'
import { useAuth } from '@/features/auth/model/use-auth'
import { paths } from '@/shared/routes/paths'

export function PublicOnlyRoute({ children }: PropsWithChildren) {
  const { status } = useAuth()

  if (status === 'loading') {
    return <SessionLoader />
  }

  if (status === 'authenticated') {
    return <Navigate to={paths.catalog} replace />
  }

  return children
}
