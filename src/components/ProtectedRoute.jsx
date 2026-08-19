import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { canAccess } from '../lib/roles'
import { Spinner } from './ui/Spinner'

export default function ProtectedRoute({ children, requiredRole, roles }) {
  const user = useAuthStore((s) => s.user)
  const profile = useAuthStore((s) => s.profile)
  const loading = useAuthStore((s) => s.loading)
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center">
        <Spinner size="lg" />
        <p className="text-sm text-stone-400 mt-4">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />
  }

  const role = profile?.role
  const required = requiredRole ? (Array.isArray(requiredRole) ? requiredRole : [requiredRole]) : roles

  if (required && !required.includes(role)) {
    return <Navigate to="/dashboard" replace />
  }

  if (!canAccess(role, location.pathname)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}