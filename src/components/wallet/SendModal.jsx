import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Loader2, ExternalLink } from 'lucide-react';
import { useWeb3 } from '../../contexts/Web3Context';

const gasPresets = [
  { id: 'low', label: 'Low', time: '~3 mins', fee: '0.0005 ETH' },
  { id: 'medium', label: 'Medium', time: '~30 secs', fee: '0.001 ETH' },
  { id: 'high', label: 'High', time: '~10 secs', fee: '0.002 ETH' },
];

export const SendModal = ({ isOpen, onClose, onTransactionSuccess }) => {
  const { web3, account, balance } = useWeb3();
  const [step, setStep] = useState('draft'); // draft, signing, pending, success, error
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [gasPreset, setGasPreset] = useState('medium');
  const [txHash, setTxHash] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const numericBalance = parseFloat(balance.replace(' ETH', ''));

  const isValidAddress = recipient && web3 ? web3.utils.isAddress(recipient) : false;
  const isSufficientFunds = amount && !isNaN(amount) && Number(amount) > 0 && Number(amount) < numericBalance;

  const handleMax = () => {
    // Leave a small buffer for gas
    const maxAmount = Math.max(0, numericBalance - 0.002);
    setAmount(maxAmount.toFixed(4));
  };

  const handleSend = async () => {
    if (!isValidAddress || !isSufficientFunds) return;

    try {
      setStep('signing');
      const amountInWei = web3.utils.toWei(amount.toString(), 'ether');

      // Simulate a slight delay before popup for effect
      await new Promise(r => setTimeout(r, 1000));

      const tx = await web3.eth.sendTransaction({
        from: account,
        to: recipient,
        value: amountInWei,
      })
      .on('transactionHash', (hash) => {
        setTxHash(hash);
        setStep('pending');
      });

      // Transaction mined
      setStep('success');
      if (onTransactionSuccess) {
        onTransactionSuccess({
          hash: tx.transactionHash,
          to: recipient,
          amount: amount,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(error.message || 'Transaction rejected.');
      setStep('error');
    }
  };

  const resetModal = () => {
    setStep('draft');
    setRecipient('');
    setAmount('');
    setTxHash('');
    setErrorMessage('');
    onClose();
  };

  // Only render when open
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="glass-card w-full max-w-md rounded-3xl border border-white/10 p-6 shadow-2xl relative overflow-hidden"
        >
          {step === 'draft' && (
            <button onClick={resetModal} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full transition-colors z-10">
              <X size={20} />
            </button>
          )}

          <div className="relative z-10">
            {/* Draft Step */}
            {step === 'draft' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Send Crypto</h3>
                  <p className="text-sm text-gray-400">Transfer ETH instantly on-chain</p>
                </div>

                <div className="space-y-4">
                  {/* Recipient */}
                  <div>
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Recipient Address</label>
                    <div className="relative mt-1">
                      <input
                        type="text"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        className={`w-full bg-white/5 border rounded-xl py-3 pl-4 pr-10 text-white placeholder-gray-500 focus:outline-none transition-all font-mono text-sm shadow-inner ${isValidAddress ? 'border-green-500/50 focus:border-green-500' : 'border-white/10 focus:border-indigo-500'}`}
                        placeholder="0x..."
                      />
                      {isValidAddress && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-green-400">
                          <CheckCircle2 size={18} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Amount */}
                  <div>
                    <div className="flex justify-between items-center ml-1 mb-1">
                      <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Amount (ETH)</label>
                      <span className="text-xs text-gray-500 font-mono">Bal: {balance}</span>
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        step="any"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className={`w-full bg-white/5 border rounded-xl py-3 pl-4 pr-20 text-white placeholder-gray-500 focus:outline-none transition-all shadow-inner ${amount && !isSufficientFunds ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-indigo-500'}`}
                        placeholder="0.00"
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                        <button onClick={handleMax} className="text-[10px] uppercase font-bold bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded">Max</button>
                        <span className="text-gray-400 font-medium text-sm pr-2">ETH</span>
                      </div>
                    </div>
                    {amount && !isSufficientFunds && (
                      <p className="text-xs text-red-400 mt-1 ml-1 flex items-center"><AlertCircle size={12} className="mr-1"/> Insufficient balance</p>
                    )}
                  </div>

                  {/* Gas Presets */}
                  <div>
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1 mb-2 block">Gas Fee</label>
                    <div className="grid grid-cols-3 gap-2">
                      {gasPresets.map((preset) => (
                        <button
                          key={preset.id}
                          onClick={() => setGasPreset(preset.id)}
                          className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${
                            gasPreset === preset.id
                              ? 'bg-indigo-500/20 border-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                              : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                          }`}
                        >
                          <span className="text-xs font-bold">{preset.label}</span>
                          <span className="text-[10px] opacity-70 mt-0.5">{preset.time}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSend}
                  disabled={!isValidAddress || !isSufficientFunds}
                  className="w-full py-4 mt-6 bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white rounded-xl font-bold transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Review & Send
                </button>
              </div>
            )}

            {/* Signing Step */}
            {step === 'signing' && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Loader2 size={48} className="text-indigo-400 animate-spin mb-6" />
                <h3 className="text-2xl font-bold text-white mb-2">Awaiting Signature</h3>
                <p className="text-gray-400">Please confirm the transaction in your wallet.</p>
              </div>
            )}

            {/* Pending Step */}
            {step === 'pending' && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="relative w-16 h-16 flex items-center justify-center mb-6">
                  <span className="absolute inset-0 rounded-full border-4 border-amber-500/20"></span>
                  <span className="absolute inset-0 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></span>
                </div>
                <h3 className="text-xl font-bold text-amber-400 mb-2 animate-pulse">Broadcasting Transaction...</h3>
                <p className="text-sm text-gray-400 mb-6">Your transaction is being confirmed on the blockchain.</p>
                
                <a 
                  href={`https://sepolia.etherscan.io/tx/${txHash}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors bg-indigo-500/10 px-4 py-2 rounded-lg"
                >
                  <span>View on Etherscan</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            )}

            {/* Success Step */}
            {step === 'success' && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                  <CheckCircle2 size={40} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Sent Successfully!</h3>
                <p className="text-gray-400 mb-8">Your ETH has reached its destination.</p>
                <button 
                  onClick={resetModal}
                  className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors"
                >
                  Done
                </button>
              </div>
            )}

            {/* Error Step */}
            {step === 'error' && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-20 h-20 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(239,68,68,0.3)]">
                  <AlertCircle size={40} className="text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Transaction Failed</h3>
                <p className="text-red-400/80 mb-8 max-w-[250px] mx-auto text-sm">{errorMessage}</p>
                <button 
                  onClick={() => setStep('draft')}
                  className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
