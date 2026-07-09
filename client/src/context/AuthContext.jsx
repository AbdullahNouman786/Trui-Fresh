import { createContext, useContext, useState, useCallback } from 'react'
import api from '../api/axios.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('soapco_user')
    return stored ? JSON.parse(stored) : null
  })

  const persist = useCallback((data) => {
    const { token, ...userData } = data
    localStorage.setItem('soapco_token', token)
    localStorage.setItem('soapco_user', JSON.stringify(userData))
    setUser(userData)
  }, [])

  const login = useCallback(
    async (email, password) => {
      const { data } = await api.post('/auth/login', { email, password })
      persist(data)
      return data
    },
    [persist]
  )

  const register = useCallback(
    async (payload) => {
      const { data } = await api.post('/auth/register', payload)
      persist(data)
      return data
    },
    [persist]
  )

  const updateProfile = useCallback(
    async (payload) => {
      const { data } = await api.put('/auth/profile', payload)
      persist(data)
      return data
    },
    [persist]
  )

  const logout = useCallback(() => {
    localStorage.removeItem('soapco_token')
    localStorage.removeItem('soapco_user')
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
