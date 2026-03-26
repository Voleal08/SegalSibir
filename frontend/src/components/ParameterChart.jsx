import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const ParameterChart = ({ parameter }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_URL}/parameters/${parameter}`);
        setData(response.data);
      } catch (error) {
        console.error(`Ошибка загрузки ${parameter}:`, error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, [parameter]);

  const getConfig = () => {
    switch (parameter) {
      case "temperature":
        return { color: "#ef4444", unit: "°C", domain: [430, 500] }; // Red
      case "pressure":
        return { color: "#f97316", unit: "тс", domain: [1350, 1700] }; // Orange
      case "speed":
        return { color: "#22c55e", unit: "м/с", domain: [2, 5] }; // Green
      default:
        return { color: "#0ea5e9", unit: "", domain: [0, 100] }; // Primary Blue
    }
  };

  const config = getConfig();

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" /> {/* Darker grid */}
          <XAxis
            dataKey="time"
            tick={{ fill: "#94a3b8", fontSize: 12 }} // Muted text
            tickFormatter={(value) => value.split(" ")[1]}
          />
          <YAxis
            domain={config.domain}
            tick={{ fill: "#94a3b8", fontSize: 12 }} // Muted text
            unit={config.unit}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(30, 41, 59, 0.9)",
              border: "1px solid rgba(148, 163, 184, 0.2)",
              borderRadius: "8px",
              color: "#e2e8f0",
            }}
            itemStyle={{ color: "#e2e8f0" }}
            labelStyle={{ color: "#94a3b8" }}
            formatter={(value) => [`${value} ${config.unit}`, "Значение"]}
            labelFormatter={(label) => `Время: ${label}`}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={config.color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6, fill: config.color, stroke: config.color, strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ParameterChart;