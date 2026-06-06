import React from 'react';

export const SkeletonAnalytics = () => {
  return (
    <div className="space-y-6 w-full animate-pulse">
      {/* Top Header Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-32 glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
        <div className="h-32 glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
        <div className="h-32 glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
      </div>

      {/* Main Insights Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Token Insights Search & Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="h-20 glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
          <div className="h-[400px] glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
        </div>

        {/* Holder Distribution */}
        <div className="lg:col-span-1 h-full min-h-[400px] glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
      </div>

      {/* Bottom Heatmap Area */}
      <div className="h-64 glass-card rounded-2xl border border-white/5 bg-white/[0.02]"></div>
    </div>
  );
};
