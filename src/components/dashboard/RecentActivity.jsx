import React from 'react';
import { Clock, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const RecentActivity = ({ transactions = [] }) => {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col h-full max-h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-200">Recent Activity</h3>
        <Clock size={18} className="text-gray-400" />
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {transactions.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-70">
            <Clock size={32} className="mb-2 text-indigo-400/50" />
            <p>No transactions yet.</p>
          </div>
        ) : (
          transactions.map((tx, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center border border-pink-500/30">
                  <ArrowUpRight size={18} className="text-pink-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Sent ETH</p>
                  <p className="text-xs text-gray-400 font-mono">To: {tx.to.substring(0,6)}...{tx.to.substring(tx.to.length-4)}</p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <p className="text-sm font-bold text-white">-{tx.amount} ETH</p>
                <div className="flex items-center text-xs text-green-400 mt-1">
                  <CheckCircle2 size={12} className="mr-1" />
                  <span>Success</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
