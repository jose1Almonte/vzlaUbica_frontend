import { Navigate } from 'react-router-dom'
import { useApp } from '../auth/AuthProvider'

export default function Login() {
  const { isAuthenticated, isLoading, loginWithRedirect } = useApp()

  if (isLoading) return <div className="loading">Cargando...</div>
  if (isAuthenticated) return <Navigate to="/" replace />

  return (
    <section className="auth-card">
      <h1>VzlaUbica</h1>
      <p>Conectamos familias que necesitan refugio con quienes pueden ofrecerlo.</p>
      <button className="btn btn-primary" onClick={() => loginWithRedirect()}>
        Iniciar sesión / Registrarse
      </button>
    </section>
  )
}
