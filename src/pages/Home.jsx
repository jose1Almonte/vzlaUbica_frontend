import { useApp } from '../auth/AuthProvider'

export default function Home() {
  const { user, logout } = useApp()

  return (
    <section id="center">
      <h1>VzlaUbica</h1>
      <p>Bienvenido, {user?.name}</p>
      <p>Aquí irá el dashboard con el suiche (Busco / Ofrezco refugio).</p>
      <button
        className="btn btn-secondary"
        onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
      >
        Cerrar sesión
      </button>
    </section>
  )
}
