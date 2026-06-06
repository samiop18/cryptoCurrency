import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

const data = [
  { name: 'Ethereum', value: 60, color: '#ec4899' }, // Neon Pink
  { name: 'Bitcoin', value: 30, color: '#6366f1' },  // Neon Indigo
  { name: 'USDC', value: 10, color: '#10b981' },     // Neon Green
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="glass-card px-4 py-2 rounded-xl border border-white/10 backdrop-blur-md text-white text-sm">
        <span className="font-semibold">{data.name}</span>
        <span className="ml-2 text-gray-300 font-mono">{data.value}%</span>
      </div>
    );
  }
  return null;
};

export const PortfolioOverview = () => {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col h-full min-h-[300px]">
      <h3 className="text-xl font-semibold text-gray-200 mb-2">Allocation</h3>
      
      <div className="flex-1 w-full relative min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: `drop-shadow(0px 0px 8px ${entry.color}80)` }} />
              ))}
            </Pie>
            <RechartsTooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <span className="block text-2xl font-bold text-white">3</span>
            <span className="block text-xs text-gray-400 font-medium">Assets</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-4">
        {data.map((item, i) => (
          <div key={i} className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }}></div>
            <span className="text-xs text-gray-300">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
