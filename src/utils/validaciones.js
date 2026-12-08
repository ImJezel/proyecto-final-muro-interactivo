// Funciones puras (sin Firebase) para validar formularios. Se prueban con node:test.

export const MAX_CARACTERES = 280
export const DOMINIO_CORREO = 'muro-jezel.web'

const REGEX_USUARIO = /^(?!.*\.\.)[a-z0-9][a-z0-9._]{1,18}[a-z0-9]$/
const REGEX_NOMBRE = /^\p{L}[\p{L} '-]{1,39}$/u

export const normalizarUsuario = (usuario) => usuario.trim().toLowerCase()

// Firebase Auth trabaja con correos: el usuario se convierte en un correo sintetico.
export const correoDeUsuario = (usuario) => `${normalizarUsuario(usuario)}@${DOMINIO_CORREO}`
export const usuarioDeCorreo = (correo) => correo.split('@')[0]

export function validarUsuario(usuario) {
  const u = normalizarUsuario(usuario)
  if (!u) return 'El usuario es obligatorio.'
  if (u.length < 3 || u.length > 20) return 'El usuario debe tener entre 3 y 20 caracteres.'
  if (!REGEX_USUARIO.test(u)) {
    return 'Usa solo letras, números, punto o guion bajo (sin empezar ni terminar con ellos).'
  }
  return null
}

export function validarNombre(valor, campo = 'El nombre') {
  const v = valor.trim()
  if (!v) return `${campo} es obligatorio.`
  if (!REGEX_NOMBRE.test(v)) return `${campo} debe tener entre 2 y 40 letras.`
  return null
}

export function validarClave(clave) {
  if (!clave) return 'La clave es obligatoria.'
  if (clave.length < 6) return 'La clave debe tener al menos 6 caracteres.'
  return null
}

// Devuelve un objeto { campo: mensaje } solo con los campos que tienen error.
export function validarRegistro({ usuario, nombre, apellido, clave, confirmacion }) {
  const errores = {
    usuario: validarUsuario(usuario),
    nombre: validarNombre(nombre, 'El nombre'),
    apellido: validarNombre(apellido, 'El apellido'),
    clave: validarClave(clave),
    confirmacion: clave === confirmacion ? null : 'Las claves no coinciden.',
  }
  return Object.fromEntries(Object.entries(errores).filter(([, msg]) => msg))
}

export function validarPublicacion(texto) {
  const t = texto.trim()
  if (!t) return 'La publicación no puede estar vacía.'
  if (t.length > MAX_CARACTERES) return `Máximo ${MAX_CARACTERES} caracteres.`
  return null
}
