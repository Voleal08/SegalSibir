import { useState } from 'react'
import { Search, Filter, MoreVertical, Check } from 'lucide-react'

// ... (Тут твои данные массива batches, оставляем как есть)
const batches = [
  { id: 'B-8839', date: '26 Окт 2023, 11:30', product: 'Сплав A7', status: 'critical', risk: '85%' },
  { id: 'B-8838', date: '26 Окт 2023, 10:15', product: 'Сплав A7', status: 'ok', risk: '2%' },
  { id: 'B-8837', date: '26 Окт 2023, 09:00', product: 'Сплав B2', status: 'warning', risk: '45%' },
  { id: 'B-8836', date: '26 Окт 2023, 08:20', product: 'Сплав A7', status: 'ok', risk: '4%' },
  { id: 'B-8835', date: '25 Окт 2023, 18:45', product: 'Сплав C1', status: 'ok', risk: '1%' },
]

export default function Batches() {
  // Состояние для меню фильтров
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Журнал партий</h1>
          <p className="text-sm text-slate-500 mt-1">История производства и оценка качества ИИ</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-visible">
        {/* Панель инструментов таблицы */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-4 bg-slate-50/50 relative">
          
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Поиск по ID партии..." 
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all bg-white shadow-sm"
            />
          </div>

          {/* КНОПКА ФИЛЬТРА */}
          <div className="relative">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-2 px-5 py-2.5 border rounded-xl text-sm font-bold transition-all shadow-sm ${
                isFilterOpen 
                  ? 'bg-blue-50 border-blue-200 text-blue-700 ring-4 ring-blue-500/10' 
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
              }`}
            >
              <Filter className="w-4 h-4" />
              Фильтры
              {/* Бедж активного фильтра */}
              <span className="flex items-center justify-center w-5 h-5 ml-1 bg-blue-600 text-white rounded-md text-[10px]">1</span>
            </button>

            {/* ВЫПАДАЮЩЕЕ МЕНЮ ФИЛЬТРОВ */}
            {isFilterOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 z-50 animate-in fade-in slide-in-from-top-2 p-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Статус прогноза</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded border border-blue-600 bg-blue-600 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">Все статусы</span>
                  </label>
                  <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded border border-slate-300 bg-white"></div>
                    <span className="text-sm font-medium text-rose-600">Только дефекты (Критика)</span>
                  </label>
                  <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded border border-slate-300 bg-white"></div>
                    <span className="text-sm font-medium text-emerald-600">Только норма</span>
                  </label>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-sm font-bold transition-colors shadow-sm">
                    Применить
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Сама таблица (без изменений) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            {/* ... Код таблицы, который был раньше (thead и tbody) ... */}
            <thead>
              <tr className="bg-white text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4">ID Партии</th>
                <th className="px-6 py-4">Дата и Время</th>
                <th className="px-6 py-4">Продукт</th>
                <th className="px-6 py-4">ML Прогноз</th>
                <th className="px-6 py-4 text-right">Риск дефекта</th>
                <th className="px-6 py-4 text-center">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700 bg-white">
              {batches.map((batch) => (
                <tr key={batch.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{batch.id}</td>
                  <td className="px-6 py-4 font-medium text-slate-500">{batch.date}</td>
                  <td className="px-6 py-4 font-medium">{batch.product}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={batch.status} />
                  </td>
                  <td className="px-6 py-4 text-right font-black text-slate-900">{batch.risk}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-slate-400 hover:text-slate-900 transition-colors p-1.5 rounded-lg hover:bg-slate-100">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = {
    ok: "bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm",
    warning: "bg-amber-50 text-amber-700 border-amber-200 shadow-sm",
    critical: "bg-rose-50 text-rose-700 border-rose-200 shadow-sm"
  }
  const texts = {
    ok: "Норма",
    warning: "Предупреждение",
    critical: "Дефект"
  }

  return (
    <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide border ${styles[status]}`}>
      {texts[status]}
    </span>
  )
}