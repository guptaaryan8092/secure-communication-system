import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

/**
 * AuthProvider — global auth state manager.
 * Persists token, user info in localStorage.
 */
export function AuthProvider({ children }) {
  const [user, setUser]     = useState(null)   // { username, role, userId, unit, token }
  const [loading, setLoading] = useState(true)  // initial auth check

  // Rehydrate auth state from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('milcom_user')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setUser(parsed)
      } catch {
        localStorage.removeItem('milcom_user')
      }
    }
    setLoading(false)
  }, [])

  /** Call after successful login/register API response */
  const login = (authResponse) => {
    const userData = {
      token:    authResponse.token,
      username: authResponse.username,
      role:     authResponse.role,
      userId:   authResponse.userId,
      unit:     authResponse.unit,
    }
    setUser(userData)
    localStorage.setItem('milcom_user', JSON.stringify(userData))
  }

  /** Clear auth state and storage */
  const logout = () => {
    setUser(null)
    localStorage.removeItem('milcom_user')
  }

  /** Check if the current user has a specific role */
  const hasRole = (role) => user?.role === role

  const isAdmin   = () => hasRole('ADMIN')
  const isOfficer = () => hasRole('OFFICER')
  const isSoldier = () => hasRole('SOLDIER')

  const value = {
    user,
    loading,
    login,
    logout,
    isAdmin,
    isOfficer,
    isSoldier,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/** Hook to consume auth context */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
