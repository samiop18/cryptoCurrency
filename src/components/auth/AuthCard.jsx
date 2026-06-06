import React from 'react';
import { motion } from 'framer-motion';

export const AuthCard = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 to-slate-900 text-white flex items-center justify-center p-4 overflow-hidden relative font-sans">
      {/* Ambient Background Blurs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[100px] animate-orb-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] animate-orb-float-delayed"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-card rounded-3xl p-8 border border-white/10 shadow-2xl backdrop-blur-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400 mb-2">
              {title}
            </h1>
            {subtitle && <p className="text-gray-400">{subtitle}</p>}
          </div>
          {children}
        </div>
      </motion.div>
    </div>
  );
};
