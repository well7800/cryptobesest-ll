
import React from 'react';

interface StatsCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: React.ReactNode;
  color?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, subValue, icon, color = "blue" }) => {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-xl hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-zinc-400 text-sm font-medium">{label}</p>
          <h3 className="text-2xl font-bold mt-1 text-zinc-100">{value}</h3>
          {subValue && <p className="text-xs text-zinc-500 mt-1">{subValue}</p>}
        </div>
        <div className={`p-2 rounded-lg bg-${color}-500/10 text-${color}-400`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
