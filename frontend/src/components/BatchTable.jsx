import { useState, useEffect } from "react";
import axios from "axios";
import { CheckCircle, XCircle, Clock } from "lucide-react";

const API_URL = "http://localhost:5000/api";

const BatchTable = ({ limit = 10 }) => {
  const [batches, setBatches] = useState([]);

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const response = await axios.get(`${API_URL}/batches?limit=${limit}`);
        setBatches(response.data);
      } catch (error) {
        console.error("Ошибка загрузки партий:", error);
      }
    };

    fetchBatches();
    const interval = setInterval(fetchBatches, 10000);
    return () => clearInterval(interval);
  }, [limit]);

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="text-success" size={18} />;
      case "defect":
        return <XCircle className="text-danger" size={18} />;
      default:
        return <Clock className="text-primary" size={18} />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "completed":
        return "Завершена";
      case "defect":
        return "Брак";
      default:
        return "В работе";
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-textPrimary">
        <thead>
          <tr className="border-b border-gray-700 text-left text-textSecondary text-sm uppercase">
            <th className="py-3 px-4">ID партии</th>
            <th className="py-3 px-4">Профиль</th>
            <th className="py-3 px-4">Статус</th>
            <th className="py-3 px-4">Риск</th>
            <th className="py-3 px-4">Время</th>
          </tr>
        </thead>
        <tbody>
          {batches.map((batch) => (
            <tr key={batch.id} className="border-b border-gray-800 hover:bg-gray-800 transition-colors duration-150">
              <td className="py-3 px-4 font-medium">{batch.id}</td>
              <td className="py-3 px-4">{batch.profile}</td>
              <td className="py-3 px-4">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(batch.status)}
                  <span>{getStatusText(batch.status)}</span>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center">
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        batch.risk < 0.4
                          ? "bg-success"
                          : batch.risk < 0.7
                          ? "bg-warning"
                          : "bg-danger"
                      }`}
                      style={{ width: `${batch.risk * 100}%` }}
                    ></div>
                  </div>
                  <span className="ml-2 text-sm">{(batch.risk * 100).toFixed(0)}%</span>
                </div>
              </td>
              <td className="py-3 px-4 text-sm text-textSecondary">{batch.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BatchTable;