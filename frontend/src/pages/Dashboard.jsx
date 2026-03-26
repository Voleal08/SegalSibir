import { useState } from "react"
import {
  Activity,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Cpu,
  Download
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"
import jsPDF from "jspdf"

const mockData = [
  { time: "08:00", temp: 450 },
  { time: "09:00", temp: 460 },
  { time: "10:00", temp: 490 },
  { time: "11:00", temp: 520 },
  { time: "12:00", temp: 465 },
  { time: "13:00", temp: 455 }
]

export default function Dashboard() {
  const [processStopped, setProcessStopped] = useState(false)
  const [reportMessage, setReportMessage] = useState(null)

  const generateReport = () => {
    const doc = new jsPDF()
    doc.text("Отчет по прессовому комплексу №4", 20, 20)
    doc.text("Температура: 520°C", 20, 35)
    doc.text("Прогноз риска: 85%", 20, 45)
    doc.save("segal-report.pdf")

    setReportMessage("Отчет сформирован")
    setTimeout(() => setReportMessage(null), 3000)
  }

  return (
    <div className="space-y-8">

      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Обзор производства
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Прессовый комплекс №4
          </p>
        </div>

        <button
          onClick={generateReport}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
        >
          <Download className="w-4 h-4" />
          Сгенерировать отчет
        </button>
      </div>

      {reportMessage && (
        <div className="text-emerald-600 font-semibold">
          {reportMessage}
        </div>
      )}

      {/* KPI карточки */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Всего партий" value="1 284" icon={Activity} />
        <StatCard title="Уровень брака" value="2.4%" icon={CheckCircle} />
        <StatCard title="Предупреждения" value="1" icon={AlertTriangle} />
        <StatCard title="Точность модели" value="98.7%" icon={Cpu} />
      </div>

      {/* График + Риск */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* График температуры */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-6">
            Температура нагрева слитка
          </h2>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="time" />
                <YAxis domain={[400, 550]} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="temp"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Блок прогноза */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col overflow-hidden">
          <div className="p-6 flex-1">
            <h2 className="text-lg font-semibold text-slate-800 mb-2">
              Прогноз риска дефекта
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Анализ текущей партии
            </p>

            <div className="flex items-center justify-center p-6 bg-rose-50 rounded-xl border border-rose-100 mb-6">
              <div className="text-center">
                <AlertTriangle className="w-10 h-10 text-rose-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-rose-600 mb-1">
                  85%
                </div>
                <div className="text-sm font-semibold text-rose-800 uppercase">
                  Высокий риск
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Причина:</span>
                <span className="font-medium text-slate-900">
                  Перегрев слитка
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Факт:</span>
                <span className="font-medium text-slate-900">
                  520°C (норма 460°C)
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-50">
            <button
              onClick={() => setProcessStopped(!processStopped)}
              className={`w-full px-4 py-2 rounded-lg font-medium transition ${
                processStopped
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-rose-600 hover:bg-rose-700 text-white"
              }`}
            >
              {processStopped
                ? "Запустить процесс"
                : "Приостановить процесс"}
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">
          {title}
        </p>
        <p className="text-2xl font-bold text-slate-900">
          {value}
        </p>
      </div>
      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
        <Icon className="w-5 h-5 text-slate-600" />
      </div>
    </div>
  )
}