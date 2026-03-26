import { useState } from 'react'
import { BrainCircuit, Lock, Mail, User, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('admin@segal.ai')
  const [password, setPassword] = useState('password123')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      onLogin()
    }, 1500)
  }

  return (
    <div className="flex min-h-screen bg-white">
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-slate-950 p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>
        <div className="relative z-10 flex items-center gap-3 text-white cursor-pointer" onClick={() => navigate('/')}>
          <BrainCircuit className="w-8 h-8 text-blue-500" />
          <span className="text-xl font-bold tracking-tight">SEGAL.AI</span>
        </div>
        <div className="relative z-10 mb-20 text-white">
          <h2 className="text-4xl font-black mb-6 leading-tight">Система <br/>управления качеством нового поколения.</h2>
          <p className="text-slate-400 text-lg max-w-md">Авторизуйтесь, чтобы получить доступ к приборной панели, управлению алгоритмами и оперативной сводке.</p>
        </div>
        <div className="relative z-10 text-sm text-slate-500 font-medium">
          © 2024 SEGAL Systems
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-20 lg:px-32 relative">
        <div className="w-full max-w-sm mx-auto">
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            {isRegister ? 'Создание аккаунта' : 'С возвращением'}
          </h1>
          <p className="text-slate-500 font-medium mb-8">
            {isRegister ? 'Зарегистрируйтесь для работы с платформой' : 'Введите данные вашей учетной записи'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                <label className="text-sm font-bold text-slate-900">ФИО сотрудника</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="text" required value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    placeholder="Иванов И.И."
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Электронная почта</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-900">Пароль</label>
                {!isRegister && <a href="#" className="text-sm font-bold text-blue-600 hover:text-blue-700">Забыли пароль?</a>}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                />
              </div>
            </div>

            <button 
              type="submit" disabled={isLoading}
              className="group w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-base font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] mt-4"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>{isRegister ? 'Зарегистрироваться' : 'Войти в аккаунт'} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium text-slate-500">
            {isRegister ? 'Уже есть аккаунт? ' : 'Нет учетной записи? '}
            <button 
              type="button" 
              onClick={() => setIsRegister(!isRegister)} 
              className="text-blue-600 hover:text-blue-700 font-bold transition-colors"
            >
              {isRegister ? 'Войти' : 'Зарегистрироваться'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}