import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import EditProductPage from './pages/admin/EditProductPage'
import MetricsPage from './pages/admin/MetricsPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import { useAdminAuth } from './hooks/useAdminAuth'

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAdminAuth()
  const [, setRefresh] = useState(0)

  if (!isAuthenticated) {
    return <AdminLoginPage onLogin={() => setRefresh((n) => n + 1)} />
  }
  return <>{children}</>
}

export default function App() {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            {/* Public */}
            <Route path="/" element={<HomePage />} />
            <Route path="/p/:slug" element={<ProductPage />} />

            {/* Admin (guarded) */}
            <Route
              path="/admin"
              element={
                <AdminGuard>
                  <AdminDashboard />
                </AdminGuard>
              }
            />
            <Route
              path="/admin/edit/:id"
              element={
                <AdminGuard>
                  <EditProductPage />
                </AdminGuard>
              }
            />
            <Route
              path="/admin/metrics"
              element={
                <AdminGuard>
                  <MetricsPage />
                </AdminGuard>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}
