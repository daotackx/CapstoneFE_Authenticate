import { createContext, useContext, useState, useEffect } from 'react'
import { loginAPI, googleLoginAPI } from '../apis/Auth/authApi'
import { getMeAPI } from '../apis/User/userApi'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const login = async (email, password) => {
    setLoading(true)
    try {
      const res = await loginAPI({ email, password })
      localStorage.setItem('accessToken', res.data.accessToken)
      localStorage.setItem('refreshToken', res.data.refreshToken)

      const userRes = await getMeAPI()
      setUser(userRes.data.user)
      setLoading(false)
      return { user: userRes.data.user }
    } catch (err) {
      setLoading(false)
      console.error('Login error:', err)
      throw err
    }
  }

  const loginGoogle = async (idToken) => {
    setLoading(true)
    try {
      const res = await googleLoginAPI(idToken)
      localStorage.setItem('accessToken', res.data.accessToken)
      localStorage.setItem('refreshToken', res.data.refreshToken)
      await Promise.resolve()
      const userRes = await getMeAPI()
      setUser(userRes.data.user)
      setLoading(false)
      return { user: userRes.data.user }
    } catch (err) {
      setLoading(false)
      throw err
    }
  }

  const logout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setUser(null)
  }

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('accessToken')
      if (token) {
        try {
          const res = await getMeAPI()
          setUser(res.data.user)
        } catch {
          setUser(null)
        }
      }
      setLoading(false)
    }
    checkAuth()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, loginGoogle }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider')
  }
  return context
}
