import React, { useState } from 'react';
import { useWeb3 } from '../../contexts/Web3Context';
import { motion } from 'framer-motion';
import { Copy, CheckCircle2, Send, ArrowDownToLine } from 'lucide-react';

export const WalletCard = ({ onOpenSend, onOpenReceive }) => {
  const { account, balance, networkName } = useWeb3();
  const [copied, setCopied] = useState(false);

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  const copyToClipboard = () => {
    if (account) {
      navigator.clipboard.writeText(account);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="glass-card relative overflow-hidden rounded-2xl w-full max-w-sm h-64 p-6 flex flex-col justify-between border border-white/10 shadow-2xl group"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      
      {/* Network Header */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-2">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
          </div>
          <span className="text-xs font-medium text-gray-300 tracking-wider uppercase">{networkName}</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
          <svg className="w-4 h-4 text-white opacity-80" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
          </svg>
        </div>
      </div>

      {/* Balance & Actions */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <p className="text-sm text-gray-400 font-medium mb-1">Total Balance</p>
          <div className="text-4xl font-bold tracking-tight text-white drop-shadow-md">
            {balance}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button onClick={onOpenReceive} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors border border-white/5 text-gray-200 shadow-lg">
            <ArrowDownToLine size={18} />
          </button>
          <button onClick={onOpenSend} className="w-10 h-10 rounded-full bg-indigo-500/20 hover:bg-indigo-500/40 flex items-center justify-center transition-colors border border-indigo-500/30 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* Address & Copy Utility */}
      <div className="relative z-10 flex items-center justify-between p-3 bg-black/20 rounded-xl border border-white/5 backdrop-blur-md">
        <span className="font-mono text-sm text-indigo-200 tracking-wider">
          {truncateAddress(account)}
        </span>
        <div className="relative">
          <button 
            onClick={copyToClipboard}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus:outline-none"
            aria-label="Copy Address"
          >
            {copied ? <CheckCircle2 size={16} className="text-green-400" /> : <Copy size={16} />}
          </button>
          
          {/* Tooltip */}
          {copied && (
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-white text-black text-xs font-bold rounded shadow-lg whitespace-nowrap">
              Copied!
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
