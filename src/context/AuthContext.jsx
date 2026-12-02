import { createContext, useContext, useEffect, useState } from 'react'
import authService from '../services/authService'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('taskflow_token')

      if (!token) {
        setLoading(false)
        return
      }

      try {
        const response = await authService.getCurrentUser()
        setUser(response.user)
      } catch (error) {
        localStorage.removeItem('taskflow_token')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  const register = async (userData) => {
    const response = await authService.register(userData)
    setUser(response.user)
    return response
  }

  const login = async (credentials) => {
    const response = await authService.login(credentials)
    setUser(response.user)
    return response
  }

  const logout = async () => {
    try {
      await authService.logout()
    } finally {
      setUser(null)
    }
  }

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    register,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)