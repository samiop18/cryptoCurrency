import React, { useEffect, useState } from 'react';
import { useCryptoWebSocket } from '../../hooks/useCryptoWebSocket';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { Bitcoin, Flame, Activity } from 'lucide-react'; // Mock icons for ETH and SOL

// Mock sparkline data
const generateSparkline = (base, volatility) => {
  return Array.from({ length: 20 }, (_, i) => ({
    value: base + Math.random() * volatility - volatility / 2
  }));
};

const sparklines = {
  BTCUSDT: generateSparkline(60000, 2000),
  ETHUSDT: generateSparkline(3000, 150),
  SOLUSDT: generateSparkline(150, 10),
};

const WatchlistItem = ({ symbol, name, icon: Icon, data }) => {
  const { price, percent, status } = data;
  const [flashClass, setFlashClass] = useState('');

  // Optimistic Flash Micro-interaction
  useEffect(() => {
    if (status === 'up') {
      setFlashClass('text-green-400 drop-shadow-[0_0_8px_#10B981]');
    } else if (status === 'down') {
      setFlashClass('text-red-400 drop-shadow-[0_0_8px_#EF4444]');
    }
    
    const timer = setTimeout(() => {
      setFlashClass('');
    }, 300);

    return () => clearTimeout(timer);
  }, [price, status]);

  const isPositive = percent >= 0;
  const sparklineData = sparklines[symbol] || [];

  return (
    <div className="glass-card p-4 rounded-2xl border border-white/5 hover:bg-white/[0.03] transition-colors flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
          <Icon size={20} className="text-gray-300" />
        </div>
        <div>
          <h4 className="text-white font-bold">{name}</h4>
          <span className="text-xs text-gray-500 font-mono">{symbol}</span>
        </div>
      </div>

      <div className="w-24 h-8 opacity-70">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sparklineData}>
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={isPositive ? '#10B981' : '#EF4444'} 
              strokeWidth={1.5} 
              dot={false} 
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="text-right flex flex-col items-end min-w-[80px]">
        <div className={`text-sm font-bold font-mono transition-all duration-300 ${flashClass || 'text-white'}`}>
          ${price > 0 ? price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '---'}
        </div>
        <div className={`text-xs font-medium mt-0.5 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{percent.toFixed(2)}%
        </div>
      </div>
    </div>
  );
};

export const Watchlist = () => {
  const liveData = useCryptoWebSocket();

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col h-full">
      <h3 className="text-xl font-semibold text-gray-200 mb-6">Live Market</h3>
      <div className="space-y-3 flex-1">
        <WatchlistItem symbol="BTCUSDT" name="Bitcoin" icon={Bitcoin} data={liveData.BTCUSDT} />
        <WatchlistItem symbol="ETHUSDT" name="Ethereum" icon={Activity} data={liveData.ETHUSDT} />
        <WatchlistItem symbol="SOLUSDT" name="Solana" icon={Flame} data={liveData.SOLUSDT} />
      </div>
    </div>
  );
};
