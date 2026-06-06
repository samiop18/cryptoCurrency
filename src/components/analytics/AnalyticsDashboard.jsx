import React, { useState, useEffect } from 'react';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { Flame, Droplets, Activity } from 'lucide-react';
import { TokenInsights } from './TokenInsights';
import { GasOptimizer } from './GasOptimizer';

// Mock data for Gas Gauge
const gasData = [
  { name: 'Priority', uv: 15, fill: '#ec4899' }, // Pink
  { name: 'Base', uv: 35, fill: '#6366f1' },     // Indigo
];

// Mock whale alerts
const whaleAlerts = [
  "Whale moved 5,000 ETH from Binance to Unknown Wallet",
  "12,400,000 USDC transferred to Kraken",
  "New contract deployed using 4.2 ETH for gas",
  "1,000 BTC withdrawn from Coinbase Pro",
];

export const AnalyticsDashboard = () => {
  const [burnCount, setBurnCount] = useState(3452100.45);

  // Simulate live burn counter
  useEffect(() => {
    const interval = setInterval(() => {
      setBurnCount(prev => prev + (Math.random() * 0.05));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Gas Gauge */}
        <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col relative overflow-hidden h-40">
          <h4 className="text-sm font-medium text-gray-400 mb-2 flex items-center z-10">
            <Activity size={16} className="mr-2 text-indigo-400" /> Current Gas
          </h4>
          <div className="flex-1 w-full relative z-10 -mt-4">
            <ResponsiveContainer width="100%" height="150%">
              <RadialBarChart
                cx="50%" cy="100%"
                innerRadius="60%" outerRadius="100%"
                barSize={10}
                data={gasData}
                startAngle={180} endAngle={0}
              >
                <RadialBar minAngle={15} background={{ fill: 'rgba(255,255,255,0.05)' }} clockWise dataKey="uv" style={{ filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.3))' }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute bottom-2 left-0 right-0 text-center">
              <span className="text-2xl font-bold text-white drop-shadow-[0_0_8px_#6366f1]">50</span>
              <span className="text-xs text-indigo-400 font-mono ml-1">Gwei</span>
            </div>
          </div>
        </div>

        {/* Burn Rate */}
        <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between h-3/4 relative group overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-pink-500/10 to-transparent opacity-50"></div>
          <h4 className="text-sm font-medium text-gray-400 flex items-center z-10">
            <Flame size={16} className="mr-2 text-pink-400" /> Total ETH Burned
          </h4>
          <div className="z-10">
            <div className="text-3xl font-bold font-mono text-white tracking-wider drop-shadow-[0_0_10px_#ec4899]">
              {burnCount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-pink-400 mt-1 uppercase tracking-widest font-semibold animate-pulse">Deflationary</p>
          </div>
        </div>

        {/* Whale Alert Ticker */}
        <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col h-40 overflow-hidden relative">
          <h4 className="text-sm font-medium text-gray-400 mb-4 flex items-center z-10">
            <Droplets size={16} className="mr-2 text-cyan-400" /> Whale Alerts
          </h4>
          <div className="relative flex-1 overflow-hidden">
            {/* Fade edges */}
            <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-b from-[#0F172A] to-transparent z-10"></div>
            <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-t from-[#0F172A] to-transparent z-10"></div>

            <motion.div
              animate={{ y: [0, -100] }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="space-y-4 pt-2"
            >
              {[...whaleAlerts, ...whaleAlerts].map((alert, i) => (
                <div key={i} className="text-sm text-gray-300 border-l-2 border-cyan-500/50 pl-3">
                  {alert}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Token Insights Section */}
      <TokenInsights />

      {/* Gas Optimizer Heatmap */}
      <GasOptimizer />

    </div>
  );
};
