import { colorAvatar, iniciales, tiempoRelativo } from '../utils/formato'
import estilos from './PostCard.module.css'

export default function PostCard({ publicacion, ahora, propia }) {
  const { autorNombre, autorUsuario, texto, fecha } = publicacion

  return (
    <article className={propia ? `${estilos.tarjeta} ${estilos.propia}` : estilos.tarjeta}>
      <div className={estilos.avatar} style={{ background: colorAvatar(autorUsuario) }} aria-hidden="true">
        {iniciales(autorNombre)}
      </div>
      <div className={estilos.cuerpo}>
        <header className={estilos.cabecera}>
          <strong className={estilos.nombre}>{autorNombre}</strong>
          <span className={estilos.usuario}>@{autorUsuario}</span>
          <span className={estilos.punto} aria-hidden="true">·</span>
          <time className={estilos.fecha} dateTime={fecha?.toISOString()} title={fecha?.toLocaleString('es-DO')}>
            {tiempoRelativo(fecha, ahora)}
          </time>
        </header>
        <p className={estilos.texto}>{texto}</p>
      </div>
    </article>
  )
}
