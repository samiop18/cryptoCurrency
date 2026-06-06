import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

const mockData = [
  { day: 'Mon', value: 4000 },
  { day: 'Tue', value: 3000 },
  { day: 'Wed', value: 5000 },
  { day: 'Thu', value: 4500 },
  { day: 'Fri', value: 6000 },
  { day: 'Sat', value: 5500 },
  { day: 'Sun', value: 7000 },
];

export const PortfolioChart = () => {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 hover:bg-white/[0.05] transition-colors h-[300px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-200">Portfolio Performance</h3>
        <span className="text-sm font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded-lg">+12.5%</span>
      </div>
      <div className="flex-1 w-full h-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5}/>
                <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ color: '#fff' }}
              labelStyle={{ color: '#9ca3af' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="url(#colorValue)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
