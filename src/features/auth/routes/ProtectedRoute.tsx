import { Navigate, Outlet } from 'react-router'
import { SessionLoader } from '@/features/auth/components/SessionLoader'
import { useAuth } from '@/features/auth/model/use-auth'
import { paths } from '@/shared/routes/paths'

export function ProtectedRoute() {
  const { status } = useAuth()

  if (status === 'loading') {
    return <SessionLoader />
  }

  if (status !== 'authenticated') {
    return <Navigate to={paths.login} replace />
  }

  return <Outlet />
}
