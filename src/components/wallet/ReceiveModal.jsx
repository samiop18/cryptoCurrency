import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { X, Copy, CheckCircle2 } from 'lucide-react';
import { useWeb3 } from '../../contexts/Web3Context';

export const ReceiveModal = ({ isOpen, onClose }) => {
  const { account } = useWeb3();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (account) {
      navigator.clipboard.writeText(account);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.substring(0, 10)}...${addr.substring(addr.length - 8)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="glass-card w-full max-w-sm rounded-3xl border border-white/10 p-6 shadow-2xl relative"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-1">Receive Assets</h3>
              <p className="text-sm text-gray-400">Scan QR or copy address to receive</p>
            </div>

            {/* QR Code Container */}
            <div className="bg-white p-4 rounded-2xl mx-auto w-48 h-48 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)] mb-6">
              {account ? (
                <QRCodeSVG value={account} size={160} level="H" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400 rounded-xl">
                  No Address
                </div>
              )}
            </div>

            {/* Address Display */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-3 mb-6 text-center">
              <span className="font-mono text-sm text-indigo-200 tracking-wider">
                {truncateAddress(account)}
              </span>
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                copied 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/10 shadow-lg'
              }`}
            >
              {copied ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={18} />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
