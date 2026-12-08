import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { mensajeDeError, registrarUsuario } from '../services/authService'
import { validarRegistro } from '../utils/validaciones'
import estilos from './Formulario.module.css'

const VACIO = { usuario: '', nombre: '', apellido: '', clave: '', confirmacion: '' }

function Campo({ etiqueta, nombre, datos, errores, onChange, prefijo, ...resto }) {
  const input = (
    <input name={nombre} value={datos[nombre]} onChange={onChange}
      aria-invalid={Boolean(errores[nombre])} {...resto} />
  )
  return (
    <label className={estilos.campo}>
      {etiqueta}
      {prefijo ? <span className={estilos.prefijo}>{input}</span> : input}
      {errores[nombre] && <span className={estilos.errorCampo}>{errores[nombre]}</span>}
    </label>
  )
}

export default function RegistroPage() {
  const { user, perfil } = useAuth()
  const [datos, setDatos] = useState(VACIO)
  const [errores, setErrores] = useState({})
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Cuando el perfil ya existe en Firestore, el registro termino: ir al muro.
  if (user && perfil) return <Navigate to="/" replace />

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  async function manejarEnvio(e) {
    e.preventDefault()
    const encontrados = validarRegistro(datos)
    setErrores(encontrados)
    setError('')
    if (Object.keys(encontrados).length) return
    setEnviando(true)
    try {
      await registrarUsuario(datos)
    } catch (err) {
      setError(mensajeDeError(err))
      setEnviando(false)
    }
  }

  const props = { datos, errores, onChange: cambiar }

  return (
    <section className={estilos.tarjeta}>
      <h1 className={estilos.titulo}>Crear cuenta</h1>
      <p className={estilos.subtitulo}>Únete al muro y comparte con la comunidad.</p>

      <form className={estilos.formulario} onSubmit={manejarEnvio} noValidate>
        <div className={estilos.fila}>
          <Campo etiqueta="Nombre" nombre="nombre" autoComplete="given-name" {...props} />
          <Campo etiqueta="Apellido" nombre="apellido" autoComplete="family-name" {...props} />
        </div>
        <Campo etiqueta="Usuario" nombre="usuario" prefijo autoComplete="username" {...props} />
        <Campo etiqueta="Clave" nombre="clave" type="password" autoComplete="new-password" {...props} />
        <Campo etiqueta="Confirmar clave" nombre="confirmacion" type="password" autoComplete="new-password" {...props} />

        {error && <p className={estilos.alerta} role="alert">{error}</p>}

        <button className={estilos.enviar} disabled={enviando}>
          {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>

      <p className={estilos.pie}>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </section>
  )
}
