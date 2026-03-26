import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'

// Импорт всех страниц
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Batches from './pages/Batches'
import Alerts from './pages/Alerts'
import Settings from './pages/Settings'
import Profile from './pages/Profile' // <-- Наша новая страница профиля

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const navigate = useNavigate()

  const handleLogin = () => {
    setIsAuthenticated(true)
    navigate('/dashboard')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    navigate('/')
  }

  // Обертка для закрытых страниц (доступно только после логина)
  const PrivateLayout = ({ children }) => {
    if (!isAuthenticated) return <Navigate to="/login" />

    return (
      <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
        <div className="flex-shrink-0">
          <Sidebar />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <header className="h-16 flex-shrink-0 bg-white border-b border-slate-200 px-8">
            <Header onLogout={handleLogout} />
          </header>
          <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      {/* Публичные страницы */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login onLogin={handleLogin} />} />

      {/* Закрытые страницы (Панель управления) */}
      <Route path="/dashboard" element={<PrivateLayout><Dashboard /></PrivateLayout>} />
      <Route path="/analytics" element={<PrivateLayout><Analytics /></PrivateLayout>} />
      <Route path="/batches" element={<PrivateLayout><Batches /></PrivateLayout>} />
      <Route path="/alerts" element={<PrivateLayout><Alerts /></PrivateLayout>} />
      <Route path="/settings" element={<PrivateLayout><Settings /></PrivateLayout>} />
      <Route path="/profile" element={<PrivateLayout><Profile /></PrivateLayout>} />
    </Routes>
  )
}