import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { publicar } from '../services/postService'
import { MAX_CARACTERES, validarPublicacion } from '../utils/validaciones'
import { colorAvatar, iniciales } from '../utils/formato'
import estilos from './PublicarPage.module.css'

export default function PublicarPage() {
  const { user, perfil } = useAuth()
  const navigate = useNavigate()
  const [texto, setTexto] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const restantes = MAX_CARACTERES - texto.length
  const nivel = restantes < 0 ? estilos.excedido : restantes <= 20 ? estilos.alerta : ''
  const invalido = Boolean(validarPublicacion(texto))

  async function manejarEnvio(e) {
    e.preventDefault()
    const mensaje = validarPublicacion(texto)
    if (mensaje) return setError(mensaje)
    setEnviando(true)
    try {
      await publicar(texto, user, perfil)
      navigate('/')
    } catch {
      setError('No se pudo publicar. Inténtalo de nuevo.')
      setEnviando(false)
    }
  }

  const nombreCompleto = perfil ? `${perfil.nombre} ${perfil.apellido}` : ''

  return (
    <section className={estilos.contenedor}>
      <h1 className={estilos.titulo}>Nueva publicación</h1>

      <form className={estilos.editor} onSubmit={manejarEnvio}>
        <div className={estilos.autor}>
          <span className={estilos.avatar} style={{ background: colorAvatar(perfil?.usuario) }}>
            {iniciales(nombreCompleto)}
          </span>
          <div>
            <strong>{nombreCompleto || 'Cargando perfil…'}</strong>
            {perfil && <span className={estilos.usuario}>@{perfil.usuario}</span>}
          </div>
        </div>

        <textarea
          name="texto"
          className={estilos.area}
          value={texto}
          onChange={(e) => { setTexto(e.target.value); setError('') }}
          placeholder="¿Qué quieres compartir hoy?"
          rows={6}
          autoFocus
        />

        <div className={estilos.barra}>
          <span className={`${estilos.contador} ${nivel}`} aria-live="polite">
            {texto.length}/{MAX_CARACTERES}
          </span>
          <button className={estilos.boton} disabled={enviando || invalido || !perfil}>
            {enviando ? 'Publicando…' : 'Publicar'}
          </button>
        </div>
        <div className={estilos.progreso}>
          <div className={`${estilos.relleno} ${nivel}`}
            style={{ width: `${Math.min(100, (texto.length / MAX_CARACTERES) * 100)}%` }} />
        </div>

        {error && <p className={estilos.error} role="alert">{error}</p>}
      </form>
    </section>
  )
}
