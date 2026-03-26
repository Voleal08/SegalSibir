import { User, Mail, Shield, Key, Clock } from 'lucide-react'

export default function Profile() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Профиль сотрудника</h1>
        <p className="text-sm text-slate-500 mt-1">Информация об учетной записи и права доступа в системе</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-center">
            <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg mb-4">
              <User className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Алексей С.</h2>
            <p className="text-sm font-medium text-blue-600 mb-6">Инженер ИИ (Администратор)</p>
            
            <button className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 py-2.5 rounded-xl text-sm font-bold transition-colors">
              Редактировать профиль
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Контактная информация</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-slate-400" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Электронная почта</div>
                    <div className="text-sm font-bold text-slate-900">admin@segal.ai</div>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-md">Подтверждена</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-slate-400" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Уровень доступа</div>
                    <div className="text-sm font-bold text-slate-900">Полный (Изменение моделей ИИ)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Безопасность</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-all group">
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  <span className="text-sm font-bold text-slate-700">Изменить пароль</span>
                </div>
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-all group">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  <span className="text-sm font-bold text-slate-700">История сессий (Входов)</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}