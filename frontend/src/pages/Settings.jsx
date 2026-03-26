import { useState } from 'react'
import { ChevronDown, Save, RotateCcw, Database, Cpu, Activity } from 'lucide-react'

export default function Settings() {
  const [algorithm, setAlgorithm] = useState('gb')
  const [learningRate, setLearningRate] = useState(0.01)
  const [maxDepth, setMaxDepth] = useState(6)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    const config = {
      algorithm,
      learningRate,
      maxDepth
    }

    localStorage.setItem('segal_model_config', JSON.stringify(config))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleReset = () => {
    setAlgorithm('gb')
    setLearningRate(0.01)
    setMaxDepth(6)
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      
      {/* Заголовок */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Настройки алгоритмов
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Управление параметрами прогнозирования дефектов
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ЛЕВАЯ ЧАСТЬ */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">
                Базовая модель
              </h2>
            </div>

            {/* Выбор алгоритма */}
            <div className="space-y-2 mb-6">
              <label className="block text-sm font-semibold text-slate-700">
                Алгоритм прогнозирования
              </label>

              <div className="relative">
                <select
                  value={algorithm}
                  onChange={(e) => setAlgorithm(e.target.value)}
                  className="w-full appearance-none bg-white border border-slate-300 hover:border-slate-400 text-slate-900 text-sm font-medium rounded-xl pl-4 pr-10 py-3 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition shadow-sm"
                >
                  <option value="gb">Градиентный бустинг</option>
                  <option value="rf">Случайный лес</option>
                  <option value="nn">Глубокая нейронная сеть</option>
                  <option value="ens">Ансамбль моделей</option>
                </select>

                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Параметры */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Шаг обучения
                </label>
                <input
                  type="number"
                  value={learningRate}
                  step="0.01"
                  onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                  className="w-full bg-white border border-slate-300 hover:border-slate-400 text-slate-900 text-sm font-medium rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Максимальная глубина
                </label>
                <input
                  type="number"
                  value={maxDepth}
                  onChange={(e) => setMaxDepth(parseInt(e.target.value))}
                  className="w-full bg-white border border-slate-300 hover:border-slate-400 text-slate-900 text-sm font-medium rounded-xl px-4 py-3 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* КНОПКИ */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleSave}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-bold transition shadow-md"
            >
              <Save className="w-5 h-5" />
              Сохранить конфигурацию
            </button>

            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-6 py-3.5 rounded-xl font-bold transition shadow-sm"
            >
              <RotateCcw className="w-5 h-5" />
              Сбросить параметры
            </button>
          </div>

          {saved && (
            <div className="text-emerald-600 font-semibold">
              Настройки сохранены
            </div>
          )}
        </div>

        {/* ПРАВАЯ ТЕМНАЯ КАРТОЧКА */}
        <div className="space-y-6">
          
          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Набор данных
              </h3>
            </div>

            <div className="space-y-4">
              <StatRow label="Записей партий" value="12 458" />
              <StatRow label="Параметров" value="42" />
              <StatRow label="Доля дефектов" value="2.4%" highlight />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
            <div className="flex gap-3">
              <Activity className="w-5 h-5 text-blue-600 mt-1" />
              <p className="text-sm text-blue-800 font-medium leading-relaxed">
                Изменение модели требует переобучения системы.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

function StatRow({ label, value, highlight }) {
  return (
    <div className="flex items-center justify-between pb-4 border-b border-slate-800">
      <span className="text-sm font-medium text-slate-400">
        {label}
      </span>
      <span className={`text-xl font-black tracking-tight ${
        highlight ? 'text-rose-400' : 'text-white'
      }`}>
        {value}
      </span>
    </div>
  )
}