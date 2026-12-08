# 🧱 Muro Interactivo

**Estudiante:** Jezel Erislander Pujols Batista · **Matrícula:** 2025-2067 · **Carrera:** Desarrollo de Software

Proyecto final de **Programación WEB** (ITLA, 2026-C-003) — Opción 1: *Muro Interactivo*.

---

## 📝 Descripción

Un muro público estilo línea de tiempo donde cualquier persona puede leer lo que publica la comunidad,
y los usuarios registrados pueden compartir mensajes cortos (máximo 280 caracteres).
Las publicaciones aparecen **en tiempo real** gracias a los *listeners* de Cloud Firestore.

## ✨ Funcionalidades

- 👀 **Ver todas las publicaciones sin iniciar sesión** (muro público en `/`).
- 🧾 **Crear una cuenta** con usuario, clave, nombre y apellido (`/registro`).
  - El nombre de usuario es **único** (verificado en Firestore con una transacción y por Firebase Auth).
  - La **clave nunca se guarda en la base de datos**: la maneja Firebase Authentication.
- 🔑 **Iniciar sesión** con usuario y clave (`/login`), con mensajes de error en español.
- ✍️ **Publicar** mensajes nuevos (`/publicar`), solo para usuarios autenticados
  (protegido con el componente `<RutaPrivada>`), con contador de caracteres y barra de progreso.
- ⏱️ Fechas relativas en español ("hace 5 min", "ayer") con `Intl.RelativeTimeFormat`.
- 📱 Diseño oscuro y adaptable a móviles.

## 🛠️ Tecnologías

| Capa | Herramienta |
| --- | --- |
| Lenguaje | JavaScript ES6+ (módulos, `async/await`, desestructuración) |
| Interfaz | React 18 (componentes funcionales + hooks), React Router v6 |
| Estilos | CSS Modules (`*.module.css`) |
| Backend | Firebase Authentication (correo/clave) + Cloud Firestore (SDK modular v11) |
| Herramientas | Vite, Firebase Emulator Suite, `node:test` |

### ¿Cómo funciona el inicio de sesión por *usuario*?

Firebase Authentication trabaja con correos, así que cada usuario se convierte en un correo interno:
`jezel` → `jezel@muro-jezel.web`. Ese correo nunca se le muestra al usuario. En Firestore se guarda
el perfil en `usuarios/{usuario}` (uid, usuario, nombre, apellido y fecha de creación), **sin la clave**.

## 📁 Estructura del proyecto

```
proyecto-final-muro-interactivo/
├── capturas/                    # Capturas de pantalla del README
├── public/icono.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / Navbar.module.css
│   │   ├── PostCard.jsx / PostCard.module.css
│   │   └── RutaPrivada.jsx      # Redirige a /login si no hay sesión
│   ├── context/
│   │   └── AuthContext.jsx      # Estado global de autenticación (useAuth)
│   ├── firebase/
│   │   └── config.js            # Inicializa Firebase (real o emuladores)
│   ├── pages/
│   │   ├── MuroPage.jsx         # Muro público en tiempo real
│   │   ├── LoginPage.jsx
│   │   ├── RegistroPage.jsx
│   │   ├── PublicarPage.jsx
│   │   └── *.module.css
│   ├── services/
│   │   ├── authService.js       # Registro, login, logout, perfil
│   │   └── postService.js       # Leer y crear publicaciones
│   ├── utils/
│   │   ├── validaciones.js      # Validaciones puras de formularios
│   │   └── formato.js           # Fechas relativas, iniciales, color de avatar
│   ├── App.jsx                  # Rutas
│   ├── main.jsx
│   └── index.css                # Variables del tema oscuro
├── tests/validaciones.test.js   # Pruebas con node:test
├── firestore.rules              # Reglas de seguridad
├── firebase.json                # Hosting (dist + SPA) y emuladores
├── .firebaserc
├── .env.example
├── index.html
├── vite.config.js
└── package.json
```

### 🗃️ Modelo de datos (Cloud Firestore)

```
usuarios/{usuario}      { uid, usuario, nombre, apellido, creado }
publicaciones/{autoId}  { texto, autorUid, autorUsuario, autorNombre, fecha }
```

## 🚀 Cómo ejecutarlo

Requisitos: **Node.js 18+**. Para los emuladores también se necesita **Java 11+**.

```bash
npm install
npm test          # pruebas de validaciones
npm run build     # compila a dist/
```

### Opción A — Con el Firebase Emulator Suite (sin cuenta de Firebase)

Si no existe un archivo `.env` con la API key, la app se conecta sola a los emuladores
usando el proyecto de demostración `demo-muro-jezel`.

```bash
# Terminal 1: emuladores (Auth :9099, Firestore :8080)
npm run emuladores

# Terminal 2: la aplicación en http://localhost:5173
npm run dev
```

### Opción B — Con un proyecto real de Firebase

1. Crea un proyecto en la [consola de Firebase](https://console.firebase.google.com/).
2. Activa **Authentication → Correo electrónico/contraseña** y crea una base de datos **Cloud Firestore**.
3. Registra una app web y copia sus datos:
   ```bash
   cp .env.example .env
   # completa VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN,
   # VITE_FIREBASE_PROJECT_ID y VITE_FIREBASE_APP_ID
   ```
4. Publica las reglas y, si quieres, el sitio:
   ```bash
   npx firebase-tools login
   npm run build
   npx firebase-tools deploy --only firestore:rules,hosting --project TU_PROYECTO
   ```

> Para forzar los emuladores aunque tengas un `.env`, usa `VITE_USE_EMULATORS=true`.

## 🔒 Reglas de seguridad

Archivo [`firestore.rules`](firestore.rules):

- **publicaciones**: cualquiera puede leer. Solo se puede crear si hay sesión, `autorUid` es el del usuario
  autenticado, `autorUsuario` corresponde a su cuenta, `autorNombre` es el nombre y apellido de su perfil,
  `texto` es un texto de 1 a 280 caracteres y `fecha` es la hora del servidor. No se permite editar ni borrar.
- **usuarios**: cualquiera puede leer. Cada quien solo puede crear **su propio** perfil
  (el `uid` y el usuario deben coincidir con la cuenta autenticada), con los campos permitidos.
  No se permite editar ni borrar.

## 📸 Capturas de pantalla

### Muro público (visitante)
![Muro público](capturas/01-muro-publico.png)

### Registro
![Registro](capturas/02-registro.png)

### Inicio de sesión
![Inicio de sesión](capturas/03-login.png)

### Nueva publicación
![Publicar](capturas/04-publicar.png)

### Muro con sesión iniciada
![Muro con publicaciones](capturas/05-muro-con-posts.png)

### Versión móvil
<img src="capturas/06-movil.png" alt="Versión móvil" width="320">
