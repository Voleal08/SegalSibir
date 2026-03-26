import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const HeatMap = () => {
  const [deviations, setDeviations] = useState([]);

  useEffect(() => {
    const fetchDeviations = async () => {
      try {
        const response = await axios.get(`${API_URL}/deviations`);
        setDeviations(response.data);
      } catch (error) {
        console.error("Ошибка загрузки отклонений:", error);
      }
    };

    fetchDeviations();
    const interval = setInterval(fetchDeviations, 5000);
    return () => clearInterval(interval);
  }, []);

  const getColorClass = (deviation) => {
    if (deviation <= 0.1) return "bg-success text-white"; // Green
    if (deviation <= 0.3) return "bg-warning text-gray-900"; // Yellow
    if (deviation <= 0.5) return "bg-orange-500 text-white"; // Orange
    return "bg-danger text-white"; // Red
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2">
        {deviations.map((dev, index) => (
          <div
            key={index}
            className={`aspect-square rounded-lg flex flex-col items-center justify-center p-2 text-center text-sm font-bold ${getColorClass(
              dev.value
            )} transition-all duration-300`}
            title={`${dev.parameter}: ${(dev.value * 100).toFixed(1)}%`}
          >
            <span className="text-xs opacity-80">{dev.parameter}</span>
            <span className="mt-1">{(dev.value * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center text-sm text-textSecondary">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-success rounded"></div>
          <span>Норма (0-10%)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-warning rounded"></div>
          <span>Предупреждение (10-30%)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-orange-500 rounded"></div>
          <span>Высокий риск (30-50%)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-danger rounded"></div>
          <span>Критично (50%+)</span>
        </div>
      </div>
    </div>
  );
};

export default HeatMap;