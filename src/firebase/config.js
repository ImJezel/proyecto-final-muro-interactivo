import { initializeApp } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'

const env = import.meta.env

// Sin API key (o con VITE_USE_EMULATORS=true) la app trabaja contra el Firebase Emulator Suite.
export const usandoEmuladores = !env.VITE_FIREBASE_API_KEY || env.VITE_USE_EMULATORS === 'true'

const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY || 'demo-api-key',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'demo-muro-jezel.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'demo-muro-jezel',
  appId: env.VITE_FIREBASE_APP_ID || 'demo-app-id',
})

export const auth = getAuth(app)
export const db = getFirestore(app)

if (usandoEmuladores) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}
