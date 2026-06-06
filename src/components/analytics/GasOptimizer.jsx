import React from 'react';
import { Flame } from 'lucide-react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = Array.from({ length: 24 }, (_, i) => i);

// Generate mock heat data: 0 to 1 intensity
const generateHeatMap = () => {
  const map = {};
  days.forEach(day => {
    map[day] = hours.map(() => {
      // Simulate higher gas during US/EU business hours (8-18)
      const isBusyHour = Math.random() > 0.5 && [8,9,10,11,12,13,14,15,16,17,18].includes(Math.floor(Math.random() * 24));
      return isBusyHour ? 0.6 + Math.random() * 0.4 : Math.random() * 0.4;
    });
  });
  return map;
};

const heatData = generateHeatMap();

const getHeatColor = (intensity) => {
  if (intensity > 0.7) return 'bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.5)]'; // High (Neon Pink)
  if (intensity > 0.4) return 'bg-purple-500/60 shadow-[0_0_8px_rgba(168,85,247,0.3)]'; // Medium
  return 'bg-indigo-500/20'; // Low (Indigo)
};

export const GasOptimizer = () => {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 w-full overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-200 flex items-center">
            <Flame size={20} className="text-pink-400 mr-2" />
            Gas Optimizer
          </h3>
          <p className="text-sm text-gray-400 mt-1">7-Day Historical Network Congestion (UTC)</p>
        </div>
        <div className="flex items-center space-x-3 text-xs text-gray-400 font-medium">
          <div className="flex items-center"><span className="w-3 h-3 rounded bg-indigo-500/20 mr-1"></span> Low</div>
          <div className="flex items-center"><span className="w-3 h-3 rounded bg-purple-500/60 mr-1"></span> Med</div>
          <div className="flex items-center"><span className="w-3 h-3 rounded bg-pink-500 mr-1"></span> High</div>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar pb-2">
        <div className="min-w-[700px]">
          {/* Hours Header */}
          <div className="flex ml-12 mb-2 text-[10px] text-gray-500 font-mono">
            {hours.map(h => (
              <div key={h} className="flex-1 text-center">{h}h</div>
            ))}
          </div>

          {/* Grid */}
          <div className="space-y-2">
            {days.map(day => (
              <div key={day} className="flex items-center">
                <div className="w-12 text-xs font-medium text-gray-400 uppercase tracking-wider">{day}</div>
                <div className="flex-1 flex space-x-1">
                  {heatData[day].map((intensity, idx) => (
                    <div 
                      key={idx} 
                      className={`flex-1 h-8 rounded-md transition-all duration-300 hover:scale-110 cursor-pointer ${getHeatColor(intensity)}`}
                      title={`${day} ${idx}:00 - Intensity: ${(intensity * 100).toFixed(0)}%`}
                    ></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
