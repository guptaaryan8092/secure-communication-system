import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from './LoadingSpinner'

/**
 * ProtectedRoute — wraps routes that require authentication.
 * Redirects to /login if the user is not authenticated.
 * Optionally restricts to specific roles.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, loading, user } = useAuth()

  // While checking localStorage for existing auth
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-mil-dark">
        <LoadingSpinner size="lg" text="Authenticating..." />
      </div>
    )
  }

  // Not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Role gate (optional)
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
