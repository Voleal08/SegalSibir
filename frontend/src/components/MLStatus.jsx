import { Cpu, TrendingUp, Clock } from "lucide-react";

const MLStatus = ({ stats }) => {
  return (
    <div className="card flex items-center space-x-6 bg-gradient-to-r from-primary/20 to-transparent">
      <div className="flex items-center space-x-2">
        <Cpu size={20} className="text-primary" />
        <span className="text-sm text-textSecondary">Модель ИИ</span>
      </div>
      <div className="flex items-center space-x-2">
        <TrendingUp size={16} className="text-success" />
        <span className="text-sm text-textPrimary">{stats.modelAccuracy || "96.2%"} точность</span>
      </div>
      <div className="flex items-center space-x-2">
        <Clock size={16} className="text-primary" />
        <span className="text-sm text-textPrimary">{stats.uptime || "99.5%"} uptime</span>
      </div>
    </div>
  );
};

export default MLStatus;
