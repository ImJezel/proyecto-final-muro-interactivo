import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

const publicaciones = collection(db, 'publicaciones')

// Feed en tiempo real, de la mas reciente a la mas antigua. Devuelve la funcion para dejar de escuchar.
export function escucharPublicaciones(alRecibir, alFallar) {
  const q = query(publicaciones, orderBy('fecha', 'desc'))
  return onSnapshot(
    q,
    (snap) => alRecibir(snap.docs.map((d) => {
      const datos = d.data({ serverTimestamps: 'estimate' })
      return { id: d.id, ...datos, fecha: datos.fecha?.toDate() ?? null }
    })),
    alFallar,
  )
}

export const publicar = (texto, user, perfil) =>
  addDoc(publicaciones, {
    texto: texto.trim(),
    autorUid: user.uid,
    autorUsuario: perfil.usuario,
    autorNombre: `${perfil.nombre} ${perfil.apellido}`,
    fecha: serverTimestamp(),
  })
