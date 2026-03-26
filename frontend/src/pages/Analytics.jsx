import { useState } from 'react'
import { BrainCircuit, Cpu, Zap, Activity, Check, ArrowRight, Database, Settings2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const aiModels = [
  { 
    id: 'm1', 
    name: 'SEGAL Vision-Net v2', 
    type: 'Глубокая нейросеть', 
    accuracy: '98.7%', 
    latency: '45мс',
    description: 'Анализирует параметры прессования и температурные режимы.',
    icon: BrainCircuit 
  },
  { 
    id: 'm2', 
    name: 'XGBoost Fast Analyzer', 
    type: 'Градиентный бустинг', 
    accuracy: '95.2%', 
    latency: '12мс',
    description: 'Контроль пороговых значений температуры и скорости.',
    icon: Zap 
  },
  { 
    id: 'm3', 
    name: 'RandomForest Classic', 
    type: 'Случайный лес', 
    accuracy: '91.4%', 
    latency: '8мс',
    description: 'Резервная модель на исторических данных.',
    icon: Cpu 
  },
]

export default function Analytics() {
  const navigate = useNavigate()
  const [activeModelId, setActiveModelId] = useState('m1')

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Модели искусственного интеллекта
            </h1>
            <p className="text-sm text-slate-500">
              Управление прогнозированием дефектов
            </p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/settings')}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition"
        >
          <Settings2 className="w-4 h-4" />
          Параметры обучения
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {aiModels.map((model) => {
          const isActive = model.id === activeModelId
          const Icon = model.icon

          return (
            <div 
              key={model.id}
              className={`relative flex flex-col rounded-2xl p-1 transition ${
                isActive 
                  ? 'bg-gradient-to-b from-blue-500 to-blue-600 shadow-xl'
                  : 'bg-white border border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              <div className={`flex flex-col h-full rounded-xl p-6 ${isActive ? 'bg-slate-900' : 'bg-white'}`}>
                
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isActive ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {isActive ? (
                    <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold uppercase">
                      Активна
                    </span>
                  ) : (
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold uppercase">
                      Доступна
                    </span>
                  )}
                </div>

                <h3 className={`text-xl font-bold mb-2 ${isActive ? 'text-white' : 'text-slate-900'}`}>
                  {model.name}
                </h3>

                <p className={`text-sm mb-6 ${isActive ? 'text-slate-400' : 'text-slate-600'}`}>
                  {model.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div>
                    <div className="text-xs uppercase text-slate-400">Точность</div>
                    <div className={`text-lg font-bold ${isActive ? 'text-emerald-400' : 'text-slate-900'}`}>
                      {model.accuracy}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs uppercase text-slate-400">Отклик</div>
                    <div className={`text-lg font-bold ${isActive ? 'text-white' : 'text-slate-900'}`}>
                      {model.latency}
                    </div>
                  </div>
                </div>

                <div className="mt-auto">
                  {isActive ? (
                    <button className="w-full bg-slate-800 text-slate-400 px-4 py-3 rounded-xl text-sm font-bold cursor-default">
                      Используется системой
                    </button>
                  ) : (
                    <button 
                      onClick={() => setActiveModelId(model.id)}
                      className="w-full bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-600 text-slate-700 px-4 py-3 rounded-xl text-sm font-bold transition"
                    >
                      Переключить на эту модель
                    </button>
                  )}
                </div>

              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}