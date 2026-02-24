import { useState, useCallback } from 'react'

const AUTH_KEY = 'showroom_admin_auth'
const DEFAULT_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD ?? 'admin123'

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem(AUTH_KEY) === 'true'
  })

  const login = useCallback((password: string): boolean => {
    if (password === DEFAULT_PASSWORD) {
      localStorage.setItem(AUTH_KEY, 'true')
      setIsAuthenticated(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY)
    setIsAuthenticated(false)
  }, [])

  return { isAuthenticated, login, logout }
}
