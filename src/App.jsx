import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import RutaPrivada from './components/RutaPrivada'
import MuroPage from './pages/MuroPage'
import LoginPage from './pages/LoginPage'
import RegistroPage from './pages/RegistroPage'
import PublicarPage from './pages/PublicarPage'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<MuroPage />} />
          <Route path="/registro" element={<RegistroPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/publicar" element={<RutaPrivada><PublicarPage /></RutaPrivada>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}
