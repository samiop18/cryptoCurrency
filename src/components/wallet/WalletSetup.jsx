import React, { useState } from 'react';
import { useWeb3 } from '../../contexts/Web3Context';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Cloud, AlertTriangle, Eye, EyeOff, Copy, Check } from 'lucide-react';
import Web3 from 'web3';

export const WalletSetup = () => {
  const { connectWallet, isWalletLoading } = useWeb3();
  const [showModal, setShowModal] = useState(false);
  const [generatedAccount, setGeneratedAccount] = useState(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerateWallet = () => {
    const web3 = new Web3();
    const newAccount = web3.eth.accounts.create();
    setGeneratedAccount(newAccount);
    setShowModal(true);
    setIsRevealed(false);
    setCopied(false);
  };

  const copyToClipboard = () => {
    if (generatedAccount) {
      navigator.clipboard.writeText(generatedAccount.privateKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-8 relative">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400 mb-4">
          Connect Your Wallet
        </h2>
        <p className="text-gray-400 max-w-md mx-auto">
          Choose how you want to connect to the Nebula ecosystem. Connect an existing browser wallet or generate a new secure cloud wallet.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        {/* Card A: Browser Wallet */}
        <motion.div 
          whileHover={{ scale: 1.02, y: -5 }}
          className="glass-card p-8 rounded-2xl border border-white/10 cursor-pointer flex flex-col items-center text-center transition-all hover:bg-white/[0.05] hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] group"
          onClick={connectWallet}
        >
          <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center mb-6 border border-indigo-500/30 group-hover:bg-indigo-500/30 transition-colors">
            <Wallet size={32} className="text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Browser Wallet</h3>
          <p className="text-sm text-gray-400">Connect using MetaMask, Brave, or other injected Web3 providers.</p>
          <div className="mt-6 w-full py-3 bg-white/5 rounded-xl text-sm font-medium border border-white/5 group-hover:bg-white/10 transition-colors">
            {isWalletLoading ? 'Connecting...' : 'Connect Now'}
          </div>
        </motion.div>

        {/* Card B: Cloud Wallet */}
        <motion.div 
          whileHover={{ scale: 1.02, y: -5 }}
          className="glass-card p-8 rounded-2xl border border-white/10 cursor-pointer flex flex-col items-center text-center transition-all hover:bg-white/[0.05] hover:shadow-[0_0_30px_rgba(236,72,153,0.2)] group"
          onClick={handleGenerateWallet}
        >
          <div className="w-16 h-16 rounded-full bg-pink-500/20 flex items-center justify-center mb-6 border border-pink-500/30 group-hover:bg-pink-500/30 transition-colors">
            <Cloud size={32} className="text-pink-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Generate Cloud Wallet</h3>
          <p className="text-sm text-gray-400">Instantly generate a local Web3 key pair for testing or immediate use.</p>
          <div className="mt-6 w-full py-3 bg-white/5 rounded-xl text-sm font-medium border border-white/5 group-hover:bg-white/10 transition-colors">
            Generate Now
          </div>
        </motion.div>
      </div>

      {/* Warning Modal for Generated Wallet */}
      <AnimatePresence>
        {showModal && generatedAccount && (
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
              className="glass-card w-full max-w-lg rounded-3xl border border-red-500/30 p-8 shadow-2xl overflow-hidden relative"
            >
              {/* Danger Accent Background */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>

              <div className="flex items-center space-x-3 text-red-400 mb-6">
                <AlertTriangle size={28} />
                <h3 className="text-2xl font-bold">Important Warning</h3>
              </div>

              <div className="space-y-4 text-gray-300 text-sm mb-8">
                <p>
                  You have just generated a new Ethereum key pair locally. 
                  <strong className="text-red-400 ml-1">Do not share your Private Key with anyone.</strong>
                </p>
                <p>
                  Anyone with this key has full access to your funds. Please copy it and store it in a secure password manager.
                </p>
              </div>

              <div className="space-y-2 mb-8">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Address</label>
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-gray-300 font-mono text-sm break-all">
                  {generatedAccount.address}
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <label className="text-xs font-bold text-red-400 uppercase tracking-wider flex justify-between items-end">
                  <span>Your Private Key</span>
                  <button 
                    onClick={() => setIsRevealed(!isRevealed)}
                    className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors"
                  >
                    {isRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
                    <span>{isRevealed ? 'Hide' : 'Reveal'}</span>
                  </button>
                </label>
                
                <div className="relative group">
                  <div className={`p-4 bg-red-500/5 rounded-xl border border-red-500/20 text-red-300 font-mono text-sm break-all transition-all duration-300 ${!isRevealed ? 'blur-md select-none' : ''}`}>
                    {generatedAccount.privateKey}
                  </div>
                  
                  {isRevealed && (
                    <button 
                      onClick={copyToClipboard}
                      className="absolute top-1/2 right-4 -translate-y-1/2 p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-colors border border-red-500/30"
                    >
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  )}
                  
                  {!isRevealed && (
                    <div className="absolute inset-0 flex items-center justify-center cursor-pointer" onClick={() => setIsRevealed(true)}>
                      <span className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-xl border border-white/20 text-sm font-medium shadow-xl">
                        Click to Reveal
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <button 
                onClick={() => setShowModal(false)}
                className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors border border-white/10"
              >
                I have safely stored my Private Key
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
