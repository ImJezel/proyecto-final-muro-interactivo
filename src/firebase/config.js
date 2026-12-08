import { initializeApp } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'

// Configuración web del proyecto de Firebase (estos datos son públicos; la seguridad está en firestore.rules).
const firebaseConfig = {
  apiKey: 'AIzaSyDVhwC6JKRAC_bSq_5Pmnzt_mEXDUZEsQQ',
  authDomain: 'muro-interactivo-jezel.firebaseapp.com',
  projectId: 'muro-interactivo-jezel',
  storageBucket: 'muro-interactivo-jezel.firebasestorage.app',
  messagingSenderId: '159058361411',
  appId: '1:159058361411:web:0ffb9f5ccdfcf6c570a8f6',
}

// Con VITE_USE_EMULATORS=true la app trabaja contra el Firebase Emulator Suite (proyecto demo-muro-jezel).
export const usandoEmuladores = import.meta.env.VITE_USE_EMULATORS === 'true'

const app = initializeApp(
  usandoEmuladores ? { ...firebaseConfig, apiKey: 'demo-api-key', projectId: 'demo-muro-jezel' } : firebaseConfig,
)

export const auth = getAuth(app)
export const db = getFirestore(app)

if (usandoEmuladores) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}
