import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Activity, Lock, Wallet, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { AuthModal } from '../auth/AuthModal';

export const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleAuthRedirect = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleLaunchApp = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 to-slate-900 text-white font-sans overflow-x-hidden relative selection:bg-pink-500/30">
      
      {/* Abstract Background Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-[120px] animate-orb-float"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[150px] animate-orb-float-delayed"></div>
      </div>

      {/* Top Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-4 md:px-12 mx-auto max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="font-bold text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400"
        >
          NEBULA
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-6"
        >
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#security" className="hover:text-white transition-colors">Security</a>
            <a href="#analytics" className="hover:text-white transition-colors">Analytics</a>
          </div>
          
          <button 
            onClick={handleAuthRedirect}
            className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all border border-white/10 shadow-lg group"
          >
            <User size={18} className="text-pink-400 group-hover:text-pink-300 transition-colors" />
            <span className="font-medium text-sm hidden sm:block">
              {isAuthenticated ? 'Dashboard' : 'Sign In'}
            </span>
          </button>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 pt-8 md:pt-16 pb-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left: Copy */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 max-w-2xl text-center lg:text-left"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              The Next Era of <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 drop-shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                Web3 Finance
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed font-light">
              Experience unparalleled control over your digital assets with our glassmorphic dashboard. Real-time analytics, military-grade security, and seamless portfolio tracking.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                onClick={handleLaunchApp}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-indigo-600 hover:opacity-90 text-white rounded-xl transition-all font-bold text-lg shadow-[0_0_30px_rgba(236,72,153,0.4)] group"
              >
                <span>Launch App</span>
                <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors font-medium text-center text-gray-300">
                Explore Features
              </a>
            </div>
          </motion.div>

          {/* Right: 3D Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.4, type: "spring" }}
            className="flex-1 w-full max-w-lg relative perspective-1000"
          >
            <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden glass-card border border-white/10 shadow-[0_0_50px_rgba(99,102,241,0.2)]">
              <img 
                src="/assets/hero_image.png" 
                alt="3D Glowing Ethereum Coin" 
                className="w-full h-full object-cover mix-blend-screen scale-110"
              />
              {/* Internal glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-indigo-500/20 mix-blend-overlay pointer-events-none"></div>
            </div>
            {/* Floating UI Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-md"
            >
              <p className="text-xs text-gray-400 font-medium mb-1">Live ETH Price</p>
              <p className="text-xl font-bold text-green-400">$3,450.21 <span className="text-sm">↑</span></p>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Feature Grid */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 py-24 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Crafted for the Future</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to master your digital wealth, wrapped in a beautiful, intuitive interface.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl border border-white/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 border border-indigo-500/30">
              <Wallet size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Smart Portfolio</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Track your entire net worth across multiple networks. View token balances, NFTs, and historical performance in one seamless dashboard.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl border border-white/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center text-pink-400 mb-6 border border-pink-500/30">
              <Activity size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">On-Chain Analytics</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Dive deep into contract data with real-time liquidity pools, token holder distributions, and dynamic gas optimization heatmaps.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl border border-white/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-400 mb-6 border border-green-500/30">
              <Lock size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Ironclad Security</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your assets remain under your control. We provide robust 2FA, session management, and granular dApp permission revoking.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 mt-12">
        <div className="mx-auto max-w-7xl px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
          <div className="font-bold text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400 mb-4 md:mb-0">
            NEBULA
          </div>
          <p className="text-gray-500 text-sm">© 2026 Nebula Wallet. All rights reserved.</p>
        </div>
      </footer>

      {/* Auth Modal Overlay */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </div>
  );
};
