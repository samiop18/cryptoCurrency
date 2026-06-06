import React, { useState } from 'react';
import { useWeb3 } from '../../contexts/Web3Context';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Wallet,
  LineChart,
  ShieldCheck,
  User,
  Menu,
  X
} from 'lucide-react';

export const DashboardLayout = ({ children }) => {
  const { isConnected, connectWallet } = useWeb3();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Wallet', href: '/wallet', icon: <Wallet size={20} /> },
    { label: 'Analytics', href: '/analytics', icon: <LineChart size={20} /> },
    { label: 'Security', href: '/security', icon: <ShieldCheck size={20} /> },
  ];

  const currentPath = location.pathname;
  const currentTitle = navItems.find(item => item.href === currentPath)?.label || 'Overview';

  const SidebarContent = () => (
    <>
      <div className="p-6 font-bold text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">
        NEBULA WALLET
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item, index) => {
          const isActive = currentPath === item.href;
          return (
            <Link
              key={index}
              to={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/10 hover:shadow-lg ${isActive ? 'bg-white/10 shadow-lg border border-white/5 text-white' : 'text-gray-400 hover:text-white'
                }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="glass-card rounded-xl p-4 text-sm border-white/10 text-gray-300">
          <p className="mb-2 font-medium">Need help?</p>
          <Link
            to="/support"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-center w-full py-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 rounded-lg transition-colors border border-indigo-500/30"
          >
            Support Center
          </Link>
        </div>
      </div>
    </>
  );

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-950 to-slate-900 text-white overflow-hidden font-sans">
      {/* Floating Ambient Background Blurs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[100px] animate-orb-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] animate-orb-float-delayed"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Desktop Sidebar */}
        <aside className="w-64 glass-card m-4 rounded-2xl flex-col hidden md:flex">
          <SidebarContent />
        </aside>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden flex"
            >
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-64 glass-card h-full flex flex-col border-r border-white/10"
              >
                <div className="flex justify-end p-4 pb-0">
                  <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
                    <X size={24} />
                  </button>
                </div>
                <SidebarContent />
              </motion.aside>
              <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)}></div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          {/* Top Navbar */}
          <header className="h-16 md:h-20 flex items-center justify-between px-4 md:px-8 mt-2 md:mt-4 mx-2 md:mx-4 glass-card rounded-2xl mb-4 shrink-0 relative z-50">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden text-gray-300 hover:text-white p-1"
              >
                <Menu size={24} />
              </button>
              <h1 className="text-xl md:text-2xl font-semibold tracking-wide text-gray-100">{currentTitle}</h1>
            </div>

            <div className="flex items-center space-x-3 md:space-x-6">
              {/* Connection Status */}
              <div className="hidden sm:flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-300">
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
                <div className="relative flex h-3 w-3">
                  {isConnected ? (
                    <>
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </>
                  ) : (
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-gray-500"></span>
                  )}
                </div>
              </div>

              {/* Wallet Connect Button */}
              {!isConnected && (
                <button
                  onClick={connectWallet}
                  className="px-3 py-1.5 md:px-4 md:py-2 text-sm bg-gradient-to-r from-pink-500 to-indigo-600 rounded-lg hover:opacity-90 transition-opacity font-medium shadow-lg shadow-indigo-500/25 whitespace-nowrap"
                >
                  Connect Wallet
                </button>
              )}

              {/* Profile Dropdown */}
              <div className="relative">
                <div
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="h-8 w-8 md:h-10 md:w-10 rounded-full glass-card flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors border border-white/10 z-[9999]"
                >
                  <User size={16} className="text-gray-300" />
                </div>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-3 w-64 glass-card rounded-2xl border border-white/10 shadow-2xl py-2 z-50 backdrop-blur-2xl"
                    >
                      <div className="px-4 py-3 border-b border-white/5">
                        <p className="text-sm text-gray-400">Signed in as</p>
                        <p className="font-bold text-white truncate">alex.eth</p>
                        <div className="mt-1 flex items-center text-xs text-indigo-400 bg-indigo-500/10 w-max px-2 py-0.5 rounded border border-indigo-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                          0x71C...9A23
                        </div>
                      </div>

                      <div className="py-2">
                        <Link to="/wallet" onClick={() => setIsProfileOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                          <Wallet size={16} className="mr-3" />
                          My Wallet
                        </Link>
                        <Link to="/security" onClick={() => setIsProfileOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                          <ShieldCheck size={16} className="mr-3" />
                          Security Settings
                        </Link>
                      </div>

                      <div className="border-t border-white/5 pt-2">
                        <button
                          onClick={() => {
                            // simulate logout if we had a dedicated function here, or redirect
                            setIsProfileOpen(false);
                            window.location.href = '/security';
                          }}
                          className="w-full flex items-center px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
                        >
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </header>

          {/* Scrollable Content Area */}
          <main className="flex-1 overflow-y-auto px-2 md:px-4 pb-4">
            <div className="h-full glass-card rounded-2xl p-4 md:p-8 border border-white/5">
              {children || (
                <div className="h-full flex items-center justify-center text-gray-400">
                  <p>Dashboard Content Goes Here</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
