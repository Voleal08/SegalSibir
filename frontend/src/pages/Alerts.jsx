import { AlertOctagon, AlertTriangle, Info, CheckCircle2 } from 'lucide-react'

const alerts = [
  { id: 1, type: 'critical', title: 'Критическое давление в котле #4', time: '10 мин назад', message: 'Давление превысило норму на 15%. Система AI прогнозирует 85% вероятность дефекта партии.', batch: 'B-8839' },
  { id: 2, type: 'warning', title: 'Аномалия температуры', time: '1 час назад', message: 'Температура плавки нестабильна. Рекомендуется ручная проверка калибровки датчиков.', batch: 'B-8837' },
  { id: 3, type: 'info', title: 'Модель переобучена', time: '3 часа назад', message: 'Модель RandomForest успешно завершила цикл дообучения на новых данных.', batch: 'Система' },
]

export default function Alerts() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Центр уведомлений</h1>
          <p className="text-sm text-slate-500 mt-1">Системные алерты и предупреждения от ML-моделей</p>
        </div>
        <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <CheckCircle2 className="w-4 h-4" />
          Отметить всё как прочитанное
        </button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => {
          // Настраиваем идеальный контраст для разных типов уведомлений
          const styles = {
            critical: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-800', icon: AlertOctagon, iconColor: 'text-rose-600' },
            warning: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', icon: AlertTriangle, iconColor: 'text-amber-600' },
            info: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', icon: Info, iconColor: 'text-blue-600' },
          }[alert.type]

          const Icon = styles.icon

          return (
            <div key={alert.id} className={`flex gap-4 p-5 rounded-xl border ${styles.bg} ${styles.border}`}>
              <div className="flex-shrink-0 mt-1">
                <Icon className={`w-6 h-6 ${styles.iconColor}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`text-base font-bold ${styles.text}`}>{alert.title}</h3>
                  <span className="text-xs font-medium text-slate-500">{alert.time}</span>
                </div>
                <p className={`text-sm mb-3 ${alert.type === 'critical' ? 'text-rose-700' : 'text-slate-600'}`}>
                  {alert.message}
                </p>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-white/60 rounded-md border border-black/5 text-xs font-semibold text-slate-700">
                    Партия: {alert.batch}
                  </span>
                  {alert.type === 'critical' && (
                    <button className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-md text-xs font-semibold transition-colors shadow-sm">
                      Остановить процесс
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