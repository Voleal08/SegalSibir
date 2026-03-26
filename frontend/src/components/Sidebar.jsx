import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Activity, Database, AlertTriangle, Settings, BrainCircuit } from 'lucide-react'

export function Sidebar() {
  const location = useLocation()
  
  const navItems = [
    // ИСПРАВЛЕНА ОШИБКА НАВИГАЦИИ: теперь путь /dashboard, а не /
    { name: 'Обзор', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Модели ИИ', path: '/analytics', icon: Activity },
    { name: 'Журнал партий', path: '/batches', icon: Database },
    { name: 'Оповещения', path: '/alerts', icon: AlertTriangle },
    { name: 'Настройки', path: '/settings', icon: Settings },
  ]

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300 w-64 border-r border-slate-800">
      <div className="flex items-center gap-3 px-6 h-16 border-b border-slate-800 bg-slate-950">
        <BrainCircuit className="w-8 h-8 text-blue-500" />
        <span className="text-xl font-bold text-white tracking-tight">SEGAL.AI</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-medium text-sm ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-3 flex items-center gap-3 border border-slate-700/50">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
          <div className="text-xs">
            <p className="text-white font-bold">Система активна</p>
            <p className="text-slate-400 font-medium">Версия 2.0.1</p>
          </div>
        </div>
      </div>
    </div>
  )
}