import { Navigate } from 'react-router-dom'
import { useApp } from '../auth/AuthProvider'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useApp()

  if (isLoading) return <div className="loading">Cargando...</div>
  if (!isAuthenticated) return <Navigate to="/login" replace />

  return children
}
