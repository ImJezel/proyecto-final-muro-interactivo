import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { cerrarSesion } from '../services/authService'
import { colorAvatar, iniciales } from '../utils/formato'
import estilos from './Navbar.module.css'

const claseEnlace = ({ isActive }) => (isActive ? `${estilos.enlace} ${estilos.activo}` : estilos.enlace)

export default function Navbar() {
  const { user, perfil } = useAuth()
  const navigate = useNavigate()

  return (
    <header className={estilos.barra}>
      <nav className={estilos.contenido}>
        <Link to="/" className={estilos.marca}>
          <span className={estilos.logo} aria-hidden="true">◆</span>
          Muro<span className={estilos.marcaAcento}>Interactivo</span>
        </Link>

        <div className={estilos.enlaces}>
          <NavLink to="/" end className={claseEnlace}>Muro</NavLink>
          {user ? (
            <>
              <NavLink to="/publicar" className={claseEnlace}>Publicar</NavLink>
              {perfil && (
                <span className={estilos.perfil} title={`${perfil.nombre} ${perfil.apellido}`}>
                  <span className={estilos.mini} style={{ background: colorAvatar(perfil.usuario) }}>
                    {iniciales(`${perfil.nombre} ${perfil.apellido}`)}
                  </span>
                  <span className={estilos.arroba}>@{perfil.usuario}</span>
                </span>
              )}
              <button type="button" className={estilos.salir} onClick={() => cerrarSesion().then(() => navigate('/'))}>Salir</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={claseEnlace}>Iniciar sesión</NavLink>
              <Link to="/registro" className={estilos.boton}>Crear cuenta</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
