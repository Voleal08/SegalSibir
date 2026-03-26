import { useEffect, useState } from "react";
import axios from "axios";
import { AlertTriangle, CheckCircle, XCircle, Info } from "lucide-react";

const API_URL = "http://localhost:5000/api";

const RiskIndicator = () => {
  const [risk, setRisk] = useState({
    level: "low",
    value: 0,
    recommendations: [],
  });

  useEffect(() => {
    const fetchRisk = async () => {
      try {
        const res = await axios.get(`${API_URL}/risk/current`);
        setRisk(res.data);
      } catch (error) {
        console.error("Ошибка загрузки риска:", error);
        setRisk({ level: "error", value: 0, recommendations: ["Ошибка загрузки данных"] });
      }
    };

    fetchRisk();
    const interval = setInterval(fetchRisk, 3000);
    return () => clearInterval(interval);
  }, []);

  const getRiskConfig = () => {
    switch (risk.level) {
      case "high":
        return {
          color: "danger",
          text: "Высокий риск",
          icon: XCircle,
          message: "Требуется немедленное вмешательство",
        };
      case "medium":
        return {
          color: "warning",
          text: "Средний риск",
          icon: AlertTriangle,
          message: "Рекомендуется корректировка параметров",
        };
      case "low":
        return {
          color: "success",
          text: "Низкий риск",
          icon: CheckCircle,
          message: "Параметры в норме",
        };
      default:
        return {
          color: "secondary",
          text: "Неизвестно",
          icon: Info,
          message: "Ошибка или нет данных",
        };
    }
  };

  const config = getRiskConfig();
  const Icon = config.icon;

  return (
    <div className="card border-l-4" style={{ borderColor: `var(--color-${config.color})` }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-textPrimary">Прогноз дефекта</h2>
        <div className="text-sm text-textSecondary">
          Вероятность: <span className="font-bold text-textPrimary">{(risk.value * 100).toFixed(1)}%</span>
        </div>
      </div>

      <div className={`bg-${config.color} text-white rounded-lg p-6 mb-6 transition-all duration-300`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Icon size={32} />
            <div>
              <h3 className="text-2xl font-bold">{config.text}</h3>
              <p className="text-sm opacity-90">{config.message}</p>
            </div>
          </div>
          <div className="text-5xl font-extrabold">{(risk.value * 100).toFixed(0)}%</div>
        </div>
      </div>

      {risk.recommendations && risk.recommendations.length > 0 && (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <h4 className="font-semibold text-warning mb-2">Рекомендации ИИ:</h4>
          <ul className="space-y-2 text-textPrimary">
            {risk.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start space-x-2">
                <AlertTriangle size={16} className="mt-0.5 flex-shrink-0 text-warning" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RiskIndicator;