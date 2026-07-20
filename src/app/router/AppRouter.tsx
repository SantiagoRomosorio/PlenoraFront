import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { SessionPage } from '@/features/auth/pages/SessionPage'
import { ProtectedRoute } from '@/features/auth/routes/ProtectedRoute'
import { PublicOnlyRoute } from '@/features/auth/routes/PublicOnlyRoute'
import { paths } from '@/shared/routes/paths'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={paths.login}
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />
        <Route element={<ProtectedRoute />}>
          <Route path={paths.home} element={<SessionPage />} />
        </Route>
        <Route path="*" element={<Navigate to={paths.home} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
