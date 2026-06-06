import React, { useState } from 'react';
import { Send, ArrowDownToLine, RefreshCw, Layers } from 'lucide-react';
import { useWeb3 } from '../../contexts/Web3Context';
import { SendModal } from './SendModal';
import { ReceiveModal } from './ReceiveModal';

const mockTokens = [
  { symbol: 'ETH', name: 'Ethereum', balance: '1.245', price: 3450.21, change: '+2.4%' },
  { symbol: 'USDT', name: 'Tether USD', balance: '4500.00', price: 1.00, change: '+0.01%' },
  { symbol: 'LINK', name: 'Chainlink', balance: '120.5', price: 14.20, change: '-1.2%' },
];

const mockNfts = [
  { id: '1', name: 'Neon Visor #402', collection: 'Cyber Astronauts', image: '/assets/nfts/nft_helmet.png' },
  { id: '2', name: 'Void Core #11', collection: 'Stellar Relics', image: '/assets/nfts/nft_crystal.png' },
];

export const WalletPage = () => {
  const { account, balance } = useWeb3();
  const [isSendOpen, setIsSendOpen] = useState(false);
  const [isReceiveOpen, setIsReceiveOpen] = useState(false);

  // Calculate mock total value based on ETH balance
  const numericBalance = parseFloat(balance.replace(' ETH', '')) || 0;
  const totalValue = (numericBalance * 3450.21 + 4500 + (120.5 * 14.2)).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-bold text-white/90">My Wallet</h2>
          <div className="mt-4 glass-card p-6 rounded-2xl border border-white/10 min-w-[300px]">
            <p className="text-gray-400 text-sm font-medium mb-1">Total Net Worth</p>
            <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">
              {totalValue}
            </p>
          </div>
        </div>

        <div className="flex space-x-4 w-full md:w-auto">
          <button 
            onClick={() => setIsSendOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-300 rounded-xl transition-all border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
          >
            <Send size={18} />
            <span>Send</span>
          </button>
          <button 
            onClick={() => setIsReceiveOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all border border-white/10"
          >
            <ArrowDownToLine size={18} />
            <span>Receive</span>
          </button>
          <button 
            className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-pink-500/20 hover:bg-pink-500/40 text-pink-300 rounded-xl transition-all border border-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.2)]"
          >
            <RefreshCw size={18} />
            <span>Swap</span>
          </button>
        </div>
      </div>

      {/* Token Balances */}
      <div className="glass-card rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center bg-white/[0.02]">
          <Layers className="text-indigo-400 mr-3" size={24} />
          <h3 className="text-xl font-semibold text-white">Token Balances</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-black/20 text-xs uppercase tracking-wider text-gray-500 font-semibold border-b border-white/5">
                <th className="p-4 pl-6">Asset</th>
                <th className="p-4">Balance</th>
                <th className="p-4">Price</th>
                <th className="p-4 pr-6 text-right">Value</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                <td className="p-4 pl-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/30">
                      ETH
                    </div>
                    <div>
                      <div className="font-bold text-white">Ethereum</div>
                      <div className="text-xs text-gray-400">ETH</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-gray-200 font-mono">{numericBalance.toFixed(4)}</td>
                <td className="p-4 text-gray-400">$3,450.21</td>
                <td className="p-4 pr-6 text-right font-bold text-white">
                  ${(numericBalance * 3450.21).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
              </tr>
              {mockTokens.slice(1).map((token, idx) => (
                <tr key={idx} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                  <td className="p-4 pl-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 font-bold border border-white/10">
                        {token.symbol[0]}
                      </div>
                      <div>
                        <div className="font-bold text-white">{token.name}</div>
                        <div className="text-xs text-gray-400">{token.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-200 font-mono">{token.balance}</td>
                  <td className="p-4 text-gray-400">
                    ${token.price}
                    <span className={`ml-2 text-xs ${token.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                      {token.change}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right font-bold text-white">
                    ${(parseFloat(token.balance) * token.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* NFT Gallery */}
      <div className="glass-card rounded-2xl border border-white/10 overflow-hidden p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Digital Collectibles</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockNfts.map((nft) => (
            <div key={nft.id} className="group relative rounded-xl overflow-hidden cursor-pointer">
              {/* Image */}
              <div className="aspect-square bg-black/40 overflow-hidden">
                <img 
                  src={nft.image} 
                  alt={nft.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-xs text-pink-400 font-bold tracking-wider mb-1 uppercase">{nft.collection}</p>
                <p className="text-lg font-bold text-white">{nft.name}</p>
              </div>
            </div>
          ))}
          
          {/* Add New NFT Placeholder */}
          <div className="aspect-square rounded-xl border-2 border-dashed border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3 group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors">
                <span className="text-2xl font-light">+</span>
              </div>
              <p className="text-sm text-gray-400 font-medium">Import NFT</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <SendModal 
        isOpen={isSendOpen} 
        onClose={() => setIsSendOpen(false)} 
      />
      <ReceiveModal 
        isOpen={isReceiveOpen} 
        onClose={() => setIsReceiveOpen(false)} 
      />
    </div>
  );
};
