import React from 'react';
import { ExternalLink, ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';

export const TransactionTable = ({ transactions = [] }) => {
  return (
    <div className="glass-card rounded-2xl border border-white/10 overflow-hidden w-full">
      <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
        <h3 className="text-xl font-semibold text-white">Recent Transactions</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/20 text-xs uppercase tracking-wider text-gray-500 font-semibold border-b border-white/5">
              <th className="p-4 pl-6">Type</th>
              <th className="p-4">Date</th>
              <th className="p-4">Hash</th>
              <th className="p-4">Status</th>
              <th className="p-4 pr-6 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-12 text-center text-gray-500">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                      <Clock size={24} className="text-gray-400" />
                    </div>
                    <p className="text-lg font-medium text-gray-400">No transactions found</p>
                    <p className="text-sm mt-1">Your ledger is currently empty.</p>
                  </div>
                </td>
              </tr>
            ) : (
              transactions.map((tx, idx) => {
                const isSend = tx.type !== 'receive'; // default to send for local state
                const dateStr = new Date(tx.timestamp).toLocaleString();
                const shortHash = `${tx.hash.substring(0, 8)}...${tx.hash.substring(tx.hash.length - 6)}`;
                
                return (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                    <td className="p-4 pl-6">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${isSend ? 'bg-pink-500/10 border-pink-500/20 text-pink-400' : 'bg-green-500/10 border-green-500/20 text-green-400'}`}>
                          {isSend ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                        </div>
                        <span className="font-medium text-gray-200">{isSend ? 'Send' : 'Receive'}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-400">{dateStr}</td>
                    <td className="p-4">
                      <a 
                        href={`https://sepolia.etherscan.io/tx/${tx.hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-400 hover:text-indigo-300 font-mono flex items-center space-x-1 group-hover:underline"
                      >
                        <span>{shortHash}</span>
                        <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                        Confirmed
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right font-bold font-mono">
                      <span className={isSend ? 'text-white' : 'text-green-400'}>
                        {isSend ? '-' : '+'}{tx.amount} ETH
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
