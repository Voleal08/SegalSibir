import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Bell, User, LogOut } from 'lucide-react'

export function Header({ onLogout }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isNotifOpen, setIsNotifOpen] = useState(false)
  
  const navigate = useNavigate()

  return (
    <div className="w-full h-full flex items-center justify-between relative z-50">
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Поиск по ID партии или параметрам..." 
          className="w-full pl-10 pr-4 py-2 bg-slate-100 border border-transparent rounded-xl text-sm font-medium focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
        />
      </div>

      <div className="flex items-center gap-4">
        {/* УВЕДОМЛЕНИЯ */}
        <div className="relative">
          <button 
            onClick={() => {
              setIsNotifOpen(!isNotifOpen)
              setIsProfileOpen(false)
            }}
            className={`relative p-2.5 rounded-xl transition-all ${isNotifOpen ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 animate-in fade-in slide-in-from-top-2">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-900">Оповещения</h3>
                <span className="text-xs font-semibold bg-rose-100 text-rose-600 px-2 py-1 rounded-full">2 новых</span>
              </div>
              <div className="p-2">
                <button className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="text-sm font-bold text-slate-900 mb-1">Критическое давление</div>
                  <div className="text-xs text-slate-500">Партия #B-8839 превысила норму на 15%</div>
                </button>
                <button className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors mt-1">
                  <div className="text-sm font-bold text-slate-900 mb-1">Модель обучена</div>
                  <div className="text-xs text-slate-500">Алгоритм успешно обновлен</div>
                </button>
              </div>
              <div className="p-3 border-t border-slate-100 text-center">
                <button 
                  onClick={() => {
                    setIsNotifOpen(false)
                    navigate('/alerts')
                  }}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 w-full"
                >
                  Просмотреть все
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="w-px h-6 bg-slate-200"></div>
        
        {/* ПРОФИЛЬ */}
        <div className="relative">
          <button 
            onClick={() => {
              setIsProfileOpen(!isProfileOpen)
              setIsNotifOpen(false)
            }}
            className="flex items-center gap-3 p-1.5 pr-3 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <User className="w-4 h-4" />
            </div>
            <div className="text-left hidden md:block">
              <div className="text-sm font-bold text-slate-900 leading-tight">Алексей С.</div>
              <div className="text-xs font-medium text-slate-500">Инженер ИИ</div>
            </div>
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 animate-in fade-in slide-in-from-top-2 overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-100">
                <div className="text-sm font-bold text-slate-900">alexey@segal.ai</div>
                <div className="text-xs text-slate-500 mt-0.5">Администратор системы</div>
              </div>
              <div className="p-2">
                <button 
                  onClick={() => {
                    setIsProfileOpen(false) 
                    navigate('/profile')  
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-slate-700 rounded-xl hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <User className="w-4 h-4" />
                  Мой профиль
                </button>

                <button 
                  onClick={() => {
                    setIsProfileOpen(false) 
                    if(onLogout) onLogout() 
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-rose-600 rounded-xl hover:bg-rose-50 transition-colors mt-1"
                >
                  <LogOut className="w-4 h-4" />
                  Выйти из системы
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}