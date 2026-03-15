import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import IntroPage from './pages/IntroPage'
import Login from './pages/Login'
import Register from './pages/Register'
import CitizenDashboard from './pages/CitizenDashboard'
import PoliceDashboard from './pages/PoliceDashboard'

interface ProtectedRouteProps {
  children: React.ReactNode
  role?: 'citizen' | 'officer'
}

const ProtectedRoute = ({ children, role }: ProtectedRouteProps) => {
  const token = localStorage.getItem('eseva_token')
  const userStr = localStorage.getItem('eseva_user')

  if (!token || !userStr) return <Navigate to="/login" replace />

  try {
    const user = JSON.parse(userStr)
    if (role && user.role !== role) {
      return <Navigate to={user.role === 'officer' ? '/police' : '/citizen'} replace />
    }
    return <>{children}</>
  } catch {
    return <Navigate to="/login" replace />
  }
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IntroPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/citizen"
          element={
            <ProtectedRoute role="citizen">
              <CitizenDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/police"
          element={
            <ProtectedRoute role="officer">
              <PoliceDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
