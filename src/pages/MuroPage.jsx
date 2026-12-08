import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { escucharPublicaciones } from '../services/postService'
import PostCard from '../components/PostCard'
import estilos from './MuroPage.module.css'

export default function MuroPage() {
  const { user, perfil } = useAuth()
  const [publicaciones, setPublicaciones] = useState(null)
  const [error, setError] = useState('')
  const [ahora, setAhora] = useState(Date.now())

  // El muro es publico: se escucha sin importar si hay sesion.
  useEffect(() => escucharPublicaciones(setPublicaciones, () =>
    setError('No se pudieron cargar las publicaciones.')), [])

  // Refresca los "hace X min" cada 30 segundos.
  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className={estilos.contenedor}>
      <header className={estilos.encabezado}>
        <h1>Muro <span>Interactivo</span></h1>
        <p>Lo que la comunidad está compartiendo, en tiempo real.</p>
      </header>

      {user ? (
        <Link to="/publicar" className={estilos.invitacion}>
          <span className={estilos.mas}>+</span>
          ¿Qué estás pensando{perfil ? `, ${perfil.nombre}` : ''}?
        </Link>
      ) : (
        <div className={estilos.aviso}>
          Estás viendo el muro como visitante.{' '}
          <Link to="/login">Inicia sesión</Link> o <Link to="/registro">crea una cuenta</Link> para publicar.
        </div>
      )}

      {error && <p className={estilos.error}>{error}</p>}

      {publicaciones === null && !error && <p className={estilos.estado}>Cargando publicaciones…</p>}

      {publicaciones?.length === 0 && (
        <p className={estilos.estado}>Todavía no hay publicaciones. ¡Sé el primero en escribir algo!</p>
      )}

      {publicaciones?.length > 0 && (
        <div className={estilos.lineaTiempo}>
          {publicaciones.map((p) => (
            <PostCard key={p.id} publicacion={p} ahora={ahora} propia={p.autorUid === user?.uid} />
          ))}
        </div>
      )}
    </section>
  )
}
