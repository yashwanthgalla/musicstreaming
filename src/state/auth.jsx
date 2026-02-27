import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('ms_user')
      return raw ? JSON.parse(raw) : null
    } catch (e) {
      return null
    }
  })

  function login(userObj) {
    localStorage.setItem('ms_user', JSON.stringify(userObj))
    setUser(userObj)
  }

  function logout() {
    localStorage.removeItem('ms_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
