import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Envuelve rutas que requieren sesion. Si no hay usuario, manda a /login y recuerda a donde iba.
export default function RutaPrivada({ children }) {
  const { user, cargando } = useAuth()
  const location = useLocation()

  if (cargando) return null
  if (!user) return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  return children
}
