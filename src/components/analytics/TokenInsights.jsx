import React, { useState } from 'react';
import { Search, AlertCircle, TrendingUp } from 'lucide-react';
import { useWeb3 } from '../../contexts/Web3Context';
import { SkeletonAnalytics } from './SkeletonAnalytics';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, ComposedChart, Bar, Line, XAxis, YAxis } from 'recharts';

const holderData = [
  { name: 'Top 10 Holders', value: 45, color: '#ec4899' }, // Pink
  { name: 'Public Supply', value: 55, color: '#6366f1' },  // Indigo
];

const generateVolData = () => {
  const data = [];
  let liq = 5000000;
  for(let i=30; i>=0; i--) {
    data.push({
      day: `Day ${30-i}`,
      volume: Math.random() * 1000000 + 200000,
      liquidity: liq
    });
    liq += (Math.random() - 0.4) * 200000;
  }
  return data;
};

const volData = generateVolData();

const CustomPieTooltip = ({ active, payload }) => {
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

export const TokenInsights = () => {
  const { web3 } = useWeb3();
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, error, success

  const handleSearch = (e) => {
    e.preventDefault();
    if (!address) return;

    if (web3 && !web3.utils.isAddress(address)) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    // Simulate complex on-chain fetch
    setTimeout(() => {
      setStatus('success');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Search Panel */}
      <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">Token Insights</h3>
          <p className="text-sm text-gray-400">Analyze any ERC-20 smart contract.</p>
        </div>
        <form onSubmit={handleSearch} className="w-full md:w-auto flex-1 max-w-md relative">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className={`w-full bg-black/20 border rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none transition-all font-mono text-sm ${status === 'error' ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'}`}
            placeholder="0x Contract Address..."
          />
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <button type="submit" className="hidden"></button>
        </form>
      </div>

      {status === 'error' && (
        <div className="glass-card p-8 rounded-2xl border border-red-500/30 flex flex-col items-center text-center bg-red-500/5">
          <AlertCircle size={48} className="text-red-400 mb-4" />
          <h4 className="text-lg font-bold text-white mb-2">Invalid Contract Address</h4>
          <p className="text-gray-400 text-sm max-w-md">The address provided does not conform to the Ethereum standard. Please double-check the 0x format and try again.</p>
        </div>
      )}

      {status === 'loading' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
          <div className="lg:col-span-2 h-[400px] glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
          <div className="lg:col-span-1 h-[400px] glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
        </div>
      )}

      {status === 'success' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Liquidity & Volume */}
          <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-white/10 h-[400px] flex flex-col">
            <h4 className="text-lg font-semibold text-gray-200 mb-6 flex items-center">
              <TrendingUp size={18} className="mr-2 text-indigo-400" />
              Volume & Liquidity (30 Days)
            </h4>
            <div className="flex-1 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={volData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <XAxis dataKey="day" hide />
                  <YAxis yAxisId="left" hide domain={['auto', 'auto']} />
                  <YAxis yAxisId="right" orientation="right" hide domain={['auto', 'auto']} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar yAxisId="left" dataKey="volume" fill="#6366f1" opacity={0.5} radius={[4, 4, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="liquidity" stroke="#ec4899" strokeWidth={3} dot={false} style={{ filter: 'drop-shadow(0 0 8px rgba(236,72,153,0.5))' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Holder Distribution */}
          <div className="lg:col-span-1 glass-card p-6 rounded-2xl border border-white/10 h-[400px] flex flex-col items-center">
            <h4 className="text-lg font-semibold text-gray-200 w-full text-left mb-2">Holder Distribution</h4>
            <div className="flex-1 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={holderData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {holderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: `drop-shadow(0px 0px 10px ${entry.color})` }} />
                    ))}
                  </Pie>
                  <RechartsTooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full flex justify-between px-4 mt-2">
              <div className="text-center">
                <span className="block w-3 h-3 rounded-full bg-pink-500 shadow-[0_0_8px_#ec4899] mx-auto mb-1"></span>
                <span className="text-xs text-gray-400 font-medium">Top 10</span>
              </div>
              <div className="text-center">
                <span className="block w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1] mx-auto mb-1"></span>
                <span className="text-xs text-gray-400 font-medium">Public</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
