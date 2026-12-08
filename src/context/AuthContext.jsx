import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase/config'
import { escucharPerfil } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [perfil, setPerfil] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => onAuthStateChanged(auth, (u) => {
    setUser(u)
    setCargando(false)
  }), [])

  // El perfil se escucha en tiempo real: justo despues del registro el documento
  // todavia no existe y aparece en cuanto la transaccion termina.
  useEffect(() => {
    setPerfil(null)
    if (user) return escucharPerfil(user, setPerfil)
  }, [user])

  return (
    <AuthContext.Provider value={{ user, perfil, cargando }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}
