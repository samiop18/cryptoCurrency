import React, { useState } from 'react';
import { useWeb3 } from '../../contexts/Web3Context';
import { Send, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export const SendCrypto = ({ onTransactionSuccess }) => {
  const { web3, account } = useWeb3();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');

  const handleSend = async (e) => {
    e.preventDefault();
    if (!web3 || !account) return;

    // Validation
    if (!web3.utils.isAddress(recipient)) {
      setStatus('error');
      setMessage('Invalid Ethereum address.');
      return;
    }
    
    if (isNaN(amount) || Number(amount) <= 0) {
      setStatus('error');
      setMessage('Please enter a valid amount.');
      return;
    }

    try {
      setStatus('loading');
      setMessage('Awaiting confirmation...');

      const amountInWei = web3.utils.toWei(amount, 'ether');

      const tx = await web3.eth.sendTransaction({
        from: account,
        to: recipient,
        value: amountInWei,
      });

      setStatus('success');
      setMessage(`Sent! TxHash: ${tx.transactionHash.substring(0, 8)}...`);
      setRecipient('');
      setAmount('');
      
      if (onTransactionSuccess) {
        onTransactionSuccess({
          hash: tx.transactionHash,
          to: recipient,
          amount: amount,
          timestamp: new Date().toISOString()
        });
      }

      // Reset after a few seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);

    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage(error.message || 'Transaction failed or was rejected.');
    }
  };

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      
      <h3 className="text-xl font-semibold text-gray-200 mb-6 flex items-center">
        <Send size={20} className="mr-2 text-indigo-400" />
        Send Crypto
      </h3>

      <form onSubmit={handleSend} className="space-y-4">
        <div>
          <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Recipient Address</label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all shadow-inner font-mono text-sm"
            placeholder="0x..."
          />
        </div>

        <div>
          <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Amount (ETH)</label>
          <div className="relative mt-1">
            <input
              type="number"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all shadow-inner"
              placeholder="0.00"
            />
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <span className="text-gray-400 font-medium">ETH</span>
            </div>
          </div>
        </div>

        {status === 'error' && (
          <div className="flex items-center space-x-2 text-red-400 text-sm mt-2">
            <AlertCircle size={14} />
            <span className="truncate">{message}</span>
          </div>
        )}

        {status === 'success' && (
          <div className="flex items-center space-x-2 text-green-400 text-sm mt-2">
            <CheckCircle2 size={14} />
            <span className="truncate">{message}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full mt-4 flex items-center justify-center space-x-2 py-3 px-4 bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white rounded-xl font-medium transition-all duration-300 shadow-lg shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>{message}</span>
            </>
          ) : (
            <span>Confirm & Send</span>
          )}
        </button>
      </form>
    </div>
  );
};
