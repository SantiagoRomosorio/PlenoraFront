import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { ProtectedRoute } from '@/features/auth/routes/ProtectedRoute'
import { PublicOnlyRoute } from '@/features/auth/routes/PublicOnlyRoute'
import { CatalogPage } from '@/features/catalog/pages/CatalogPage'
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
          <Route path={paths.catalog} element={<CatalogPage />} />
        </Route>
        <Route path="*" element={<Navigate to={paths.catalog} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
