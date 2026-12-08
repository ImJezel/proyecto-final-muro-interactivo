import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, deleteUser,
} from 'firebase/auth'
import { doc, getDoc, onSnapshot, runTransaction, serverTimestamp } from 'firebase/firestore'
import { auth, db } from '../firebase/config'
import { correoDeUsuario, normalizarUsuario, usuarioDeCorreo } from '../utils/validaciones'

const MENSAJES = {
  'auth/email-already-in-use': 'Ese nombre de usuario ya está en uso. Elige otro.',
  'auth/invalid-credential': 'Usuario o clave incorrectos.',
  'auth/wrong-password': 'Usuario o clave incorrectos.',
  'auth/user-not-found': 'Usuario o clave incorrectos.',
  'auth/invalid-email': 'El nombre de usuario no es válido.',
  'auth/weak-password': 'La clave debe tener al menos 6 caracteres.',
  'auth/too-many-requests': 'Demasiados intentos. Espera un momento e inténtalo de nuevo.',
  'auth/network-request-failed': 'No hay conexión con el servidor.',
  'usuario-duplicado': 'Ese nombre de usuario ya está en uso. Elige otro.',
}

export const mensajeDeError = (error) =>
  MENSAJES[error?.code] ?? 'Ocurrió un error inesperado. Inténtalo de nuevo.'

const refUsuario = (usuario) => doc(db, 'usuarios', usuario)

function errorDuplicado() {
  return Object.assign(new Error('usuario duplicado'), { code: 'usuario-duplicado' })
}

export async function registrarUsuario({ usuario, nombre, apellido, clave }) {
  const id = normalizarUsuario(usuario)
  if ((await getDoc(refUsuario(id))).exists()) throw errorDuplicado()

  // La clave solo la guarda Firebase Authentication; nunca va a Firestore.
  const { user } = await createUserWithEmailAndPassword(auth, correoDeUsuario(id), clave)
  try {
    await runTransaction(db, async (tx) => {
      if ((await tx.get(refUsuario(id))).exists()) throw errorDuplicado()
      tx.set(refUsuario(id), {
        uid: user.uid,
        usuario: id,
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        creado: serverTimestamp(),
      })
    })
  } catch (error) {
    await deleteUser(user) // deshacer la cuenta si no se pudo guardar el perfil
    throw error
  }
}

export const iniciarSesion = (usuario, clave) =>
  signInWithEmailAndPassword(auth, correoDeUsuario(usuario), clave)

export const cerrarSesion = () => signOut(auth)

// Escucha en tiempo real el perfil (usuarios/{usuario}) del usuario autenticado.
export const escucharPerfil = (user, alCambiar) =>
  onSnapshot(refUsuario(usuarioDeCorreo(user.email)), (snap) =>
    alCambiar(snap.exists() ? snap.data() : null))
