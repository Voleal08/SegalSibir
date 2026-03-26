import { BrainCircuit, ArrowRight, ShieldCheck, Zap, Activity } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen bg-[#0a0f1c] overflow-hidden flex flex-col font-sans selection:bg-blue-500/30">
      
      {/* Декоративный фон (Сетка и неоновые сферы) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/30 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Шапка */}
      <header className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">SEGAL.AI</span>
        </div>
        <button 
          onClick={() => navigate('/login')}
          className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all backdrop-blur-md"
        >
          Войти в панель
        </button>
      </header>

      {/* Главный экран */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto pb-20">
        
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-full text-sm font-bold mb-8 backdrop-blur-md">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          Система предиктивной аналитики v2.0
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1]">
          Умный контроль <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
            дефектов на производстве
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl leading-relaxed">
          Предотвращайте брак до его появления. Нейросети SEGAL анализируют параметры оборудования в реальном времени и выявляют аномалии с точностью 98.7%.
        </p>

        <button 
          onClick={() => navigate('/login')}
          className="group flex items-center gap-3 bg-white text-slate-950 px-8 py-4 rounded-2xl text-lg font-bold transition-all hover:bg-blue-50 hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
        >
          Начать работу с платформой
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

                {/* Информационные карточки внизу */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full text-left">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:bg-white/10 transition-colors">
            <Zap className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Мгновенный анализ</h3>
            <p className="text-slate-400 text-sm">Обработка данных с датчиков за 12 миллисекунд для моментального реагирования системы.</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:bg-white/10 transition-colors">
            <Activity className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Совокупность алгоритмов</h3>
            <p className="text-slate-400 text-sm">Использование глубокого машинного обучения для обеспечения максимальной точности.</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:bg-white/10 transition-colors">
            <ShieldCheck className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Снижение доли брака</h3>
            <p className="text-slate-400 text-sm">Экономия до 30% бюджета производства за счет предотвращения выпуска дефектных партий.</p>
          </div>
        </div>
      </main>
    </div>
  )
}