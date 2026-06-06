import React, { useState, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { Web3Provider, useWeb3 } from './contexts/Web3Context'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { WalletSetup } from './components/wallet/WalletSetup'
import { WalletCard } from './components/wallet/WalletCard'
import { SendModal } from './components/wallet/SendModal'
import { ReceiveModal } from './components/wallet/ReceiveModal'
import { TransactionTable } from './components/wallet/TransactionTable'
import { PriceChart } from './components/analytics/PriceChart'
import { Watchlist } from './components/analytics/Watchlist'
import { PortfolioOverview } from './components/analytics/PortfolioOverview'
import { Loader2 } from 'lucide-react'

// Lazy loaded views
const AnalyticsDashboard = lazy(() => import('./components/analytics/AnalyticsDashboard').then(module => ({ default: module.AnalyticsDashboard })));
const WalletPage = lazy(() => import('./components/wallet/WalletPage').then(module => ({ default: module.WalletPage })));
const SecurityPage = lazy(() => import('./components/settings/SecurityPage').then(module => ({ default: module.SecurityPage })));
const SupportPage = lazy(() => import('./components/support/SupportPage').then(module => ({ default: module.SupportPage })));

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Extracted Dashboard Content
const DashboardContent = () => {
  const { isConnected } = useWeb3();
  const [transactions, setTransactions] = useState([]);
  const [isSendOpen, setIsSendOpen] = useState(false);
  const [isReceiveOpen, setIsReceiveOpen] = useState(false);

  if (!isConnected) {
    return (
      <div className="h-full w-full flex items-center justify-center min-h-[60vh]">
        <WalletSetup />
      </div>
    );
  }

  const handleTransactionSuccess = (txData) => {
    setTransactions(prev => [{...txData, type: 'send'}, ...prev]);
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-3xl font-bold text-white/90">Dashboard</h2>
        </div>
        
        {/* Top Row: Wallet Card Only */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="col-span-1">
            <WalletCard 
              onOpenSend={() => setIsSendOpen(true)} 
              onOpenReceive={() => setIsReceiveOpen(true)} 
            />
          </div>
          <div className="md:col-span-1 lg:col-span-2">
             <PriceChart />
          </div>
        </div>

        {/* Middle Row: Watchlist & Portfolio */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Watchlist />
          </div>
          <div className="lg:col-span-1">
            <PortfolioOverview />
          </div>
        </div>

        {/* Bottom Row: Ledger */}
        <div className="w-full">
          <TransactionTable transactions={transactions} />
        </div>
      </div>

      {/* Modals */}
      <SendModal 
        isOpen={isSendOpen} 
        onClose={() => setIsSendOpen(false)} 
        onTransactionSuccess={handleTransactionSuccess} 
      />
      <ReceiveModal 
        isOpen={isReceiveOpen} 
        onClose={() => setIsReceiveOpen(false)} 
      />
    </>
  );
};

// We wrap the DashboardContent in a memoized or standalone functional component so it can be lazy-loaded? 
// No, since it's defined in the same file, we can't easily lazy load it unless we split it to a separate file.
// For now, lazy loading just the AnalyticsDashboard will save a massive amount of Recharts code from the main bundle!

import { LandingPage } from './components/landing/LandingPage'

const PageLoader = () => (
  <div className="flex flex-col items-center justify-center h-full min-h-[50vh]">
    <Loader2 size={32} className="text-indigo-400 animate-spin mb-4" />
    <p className="text-gray-400 text-sm">Loading module...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Web3Provider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            
            {/* Protected Routes */}
            <Route 
              path="/*" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Suspense fallback={<PageLoader />}>
                      <Routes>
                        <Route path="dashboard" element={<DashboardContent />} />
                        <Route path="analytics" element={<AnalyticsDashboard />} />
                        <Route path="wallet" element={<WalletPage />} />
                        <Route path="security" element={<SecurityPage />} />
                        <Route path="support" element={<SupportPage />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                      </Routes>
                    </Suspense>
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Web3Provider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
