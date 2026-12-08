import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { iniciarSesion, mensajeDeError } from '../services/authService'
import estilos from './Formulario.module.css'

export default function LoginPage() {
  const { user } = useAuth()
  const location = useLocation()
  const desde = location.state?.desde
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Al iniciar sesion el contexto cambia y se redirige solo.
  if (user) return <Navigate to={desde ?? '/'} replace />

  async function manejarEnvio(e) {
    e.preventDefault()
    if (!usuario.trim() || !clave) return setError('Escribe tu usuario y tu clave.')
    setError('')
    setEnviando(true)
    try {
      await iniciarSesion(usuario, clave)
    } catch (err) {
      setError(mensajeDeError(err))
      setEnviando(false)
    }
  }

  return (
    <section className={estilos.tarjeta}>
      <h1 className={estilos.titulo}>Iniciar sesión</h1>
      <p className={estilos.subtitulo}>Entra para compartir en el muro.</p>

      {desde && <p className={estilos.info}>Debes iniciar sesión para publicar.</p>}

      <form className={estilos.formulario} onSubmit={manejarEnvio} noValidate>
        <label className={estilos.campo}>
          Usuario
          <span className={estilos.prefijo}>
            <input name="usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)}
              autoComplete="username" autoFocus />
          </span>
        </label>
        <label className={estilos.campo}>
          Clave
          <input name="clave" type="password" value={clave} onChange={(e) => setClave(e.target.value)}
            autoComplete="current-password" />
        </label>

        {error && <p className={estilos.alerta} role="alert">{error}</p>}

        <button className={estilos.enviar} disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
      </form>

      <p className={estilos.pie}>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
    </section>
  )
}
