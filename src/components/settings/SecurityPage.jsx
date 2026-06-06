import React, { useState } from 'react';
import { ShieldCheck, Smartphone, Link as LinkIcon, Monitor, LogOut, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useWeb3 } from '../../contexts/Web3Context';
import { motion } from 'framer-motion';

const mockConnectedApps = [
  { id: 1, name: 'Uniswap V3', icon: '🦄', connectedOn: '2026-05-12', permissions: 'View Balance, Suggest Transactions' },
  { id: 2, name: 'OpenSea', icon: '⛵', connectedOn: '2026-06-01', permissions: 'View Assets, Suggest Transactions' },
];

export const SecurityPage = () => {
  const { logout } = useAuth();
  const { isConnected } = useWeb3();
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);
  const [apps, setApps] = useState(mockConnectedApps);

  const handleRevoke = (id) => {
    setApps(apps.filter(app => app.id !== id));
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white/90">Security & Settings</h2>
        <p className="text-gray-400 mt-2">Manage your account security, two-factor authentication, and Web3 permissions.</p>
      </div>

      {/* 2FA Section */}
      <div className="glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="flex items-start space-x-4">
            <div className={`p-3 rounded-2xl ${is2FAEnabled ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'} border ${is2FAEnabled ? 'border-green-500/30' : 'border-gray-500/30'}`}>
              <ShieldCheck size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Two-Factor Authentication</h3>
              <p className="text-sm text-gray-400 mt-1 max-w-md">
                Add an extra layer of security to your account. We recommend using an authenticator app.
              </p>
              <div className="mt-3 flex items-center space-x-2 text-xs font-medium">
                <span className={`w-2 h-2 rounded-full ${is2FAEnabled ? 'bg-green-500' : 'bg-gray-500'}`}></span>
                <span className={is2FAEnabled ? 'text-green-400' : 'text-gray-400'}>
                  {is2FAEnabled ? 'Currently Enabled' : 'Currently Disabled'}
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setIs2FAEnabled(!is2FAEnabled)}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg ${
              is2FAEnabled 
                ? 'bg-white/10 hover:bg-white/20 text-white border border-white/10' 
                : 'bg-gradient-to-r from-pink-500 to-indigo-600 hover:opacity-90 text-white border border-transparent'
            }`}
          >
            {is2FAEnabled ? 'Disable 2FA' : 'Enable 2FA'}
          </button>
        </div>
      </div>

      {/* Connected Web3 Apps */}
      <div className="glass-card rounded-3xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/5 bg-white/[0.02]">
          <h3 className="text-xl font-bold text-white flex items-center">
            <LinkIcon size={20} className="mr-3 text-pink-400" />
            Connected dApps
          </h3>
          <p className="text-sm text-gray-400 mt-1">Applications that have permission to view your wallet address and suggest transactions.</p>
        </div>

        <div className="divide-y divide-white/5">
          {apps.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p>No applications connected.</p>
            </div>
          ) : (
            apps.map((app) => (
              <motion.div 
                layout
                key={app.id} 
                className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl border border-white/5 shadow-inner">
                    {app.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{app.name}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">Connected on {app.connectedOn}</p>
                    <p className="text-xs text-indigo-300 mt-1">Permissions: {app.permissions}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleRevoke(app.id)}
                  className="px-4 py-2 text-sm bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg transition-colors font-medium whitespace-nowrap"
                >
                  Revoke Access
                </button>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Active Sessions */}
      <div className="glass-card rounded-3xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/5 bg-white/[0.02]">
          <h3 className="text-xl font-bold text-white flex items-center">
            <Monitor size={20} className="mr-3 text-indigo-400" />
            Active Sessions
          </h3>
        </div>

        <div className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-white/10 rounded-xl border border-white/5 text-gray-300">
              <Smartphone size={24} />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="font-bold text-white">Current Device</h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/20 text-green-400 uppercase tracking-wider">Active</span>
              </div>
              <p className="text-sm text-gray-400 mt-1">Windows • Chrome Browser</p>
              <p className="text-xs text-gray-500 mt-0.5">IP: 192.168.1.104</p>
            </div>
          </div>

          <button 
            onClick={logout}
            className="flex items-center space-x-2 px-5 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 rounded-xl transition-colors font-medium"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="glass-card p-6 rounded-3xl border border-red-500/30 bg-red-500/5 mt-8">
        <div className="flex items-start space-x-4">
          <AlertTriangle size={24} className="text-red-400 shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-bold text-red-400">Danger Zone</h3>
            <p className="text-sm text-red-400/80 mt-1 mb-4">
              Permanently delete your account and wipe all local wallet data. This action cannot be undone.
            </p>
            <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-bold text-sm shadow-lg shadow-red-500/25">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
