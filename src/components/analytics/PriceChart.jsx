import React, { useState, useEffect } from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, YAxis } from 'recharts';
import { useCryptoWebSocket } from '../../hooks/useCryptoWebSocket';

// Generate simulated historical data leading up to now
const generateHistoricalData = (basePrice) => {
  const data = [];
  const now = Date.now();
  let currentPrice = basePrice * 0.98; // Start 2% lower
  
  for (let i = 60; i >= 0; i--) {
    data.push({
      time: now - i * 1000,
      price: currentPrice
    });
    // Random walk
    currentPrice = currentPrice + (Math.random() - 0.48) * (basePrice * 0.001);
  }
  return data;
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const time = new Date(data.time).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    return (
      <div className="glass-card px-4 py-3 rounded-xl border border-white/10 backdrop-blur-md shadow-2xl">
        <div className="text-white font-bold font-mono text-lg">${data.price.toFixed(2)}</div>
        <div className="text-gray-400 text-xs mt-1">{time}</div>
      </div>
    );
  }
  return null;
};

export const PriceChart = () => {
  const liveData = useCryptoWebSocket();
  const [chartData, setChartData] = useState([]);
  const btcPrice = liveData.BTCUSDT.price;

  // Initialize historical data once we get the first real price
  useEffect(() => {
    if (chartData.length === 0 && btcPrice > 0) {
      setChartData(generateHistoricalData(btcPrice));
    }
  }, [btcPrice, chartData.length]);

  // Append new live data points
  useEffect(() => {
    if (btcPrice > 0 && chartData.length > 0) {
      setChartData(prev => {
        const newData = [...prev, { time: Date.now(), price: btcPrice }];
        // Keep last 60 points
        if (newData.length > 60) newData.shift();
        return newData;
      });
    }
  }, [btcPrice]);

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 hover:bg-white/[0.03] transition-colors h-full min-h-[350px] flex flex-col relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className="text-xl font-semibold text-gray-200">BTC/USDT</h3>
          <p className="text-sm text-gray-400 mt-1">Live Market Data</p>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold font-mono transition-colors duration-300 ${liveData.BTCUSDT.status === 'up' ? 'text-green-400 drop-shadow-[0_0_8px_#10B981]' : liveData.BTCUSDT.status === 'down' ? 'text-red-400 drop-shadow-[0_0_8px_#EF4444]' : 'text-white'}`}>
            ${btcPrice > 0 ? btcPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'Loading...'}
          </div>
          {btcPrice > 0 && (
            <div className={`text-sm font-medium mt-1 ${liveData.BTCUSDT.percent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {liveData.BTCUSDT.percent >= 0 ? '+' : ''}{liveData.BTCUSDT.percent.toFixed(2)}%
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <YAxis 
              domain={['dataMin', 'dataMax']} 
              hide={true} // Hide axis
            />
            <Tooltip 
              content={<CustomTooltip />}
              cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '5 5' }}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#ec4899" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              isAnimationActive={false}
              style={{ filter: 'url(#glow)' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
