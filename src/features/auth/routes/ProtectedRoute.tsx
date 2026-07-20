import { Navigate, Outlet } from 'react-router'
import { SessionLoader } from '@/features/auth/components/SessionLoader'
import { SessionUnavailable } from '@/features/auth/components/SessionUnavailable'
import { useAuth } from '@/features/auth/model/use-auth'
import { paths } from '@/shared/routes/paths'

export function ProtectedRoute() {
  const { retrySession, signOut, status } = useAuth()

  if (status === 'loading') {
    return <SessionLoader />
  }

  if (status === 'unavailable') {
    return (
      <SessionUnavailable onRetry={retrySession} onSignOut={signOut} />
    )
  }

  if (status !== 'authenticated') {
    return <Navigate to={paths.login} replace />
  }

  return <Outlet />
}
