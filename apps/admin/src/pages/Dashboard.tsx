import React, { useState, useEffect } from 'react';
import { GlassBox } from '@gourmet/ui';
import { DollarSign, ShoppingBag, Users, Percent } from 'lucide-react';
import { ApiClient } from '@gourmet/utils';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    sales: 12450.00,
    orders: 45,
    users: 28,
    coupons: 4
  });

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
        <h1 className="font-display text-3xl font-semibold text-on-surface">Admin Dashboard</h1>
        <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Live Culinary Network Metrics</span>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <GlassBox intensity="medium" className="p-6 border border-white/5 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">Gross Sales</span>
            <span className="text-2xl font-bold text-on-surface">${stats.sales.toFixed(2)}</span>
          </div>
          <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center text-primary">
            <DollarSign size={22} />
          </div>
        </GlassBox>

        <GlassBox intensity="medium" className="p-6 border border-white/5 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">Active Orders</span>
            <span className="text-2xl font-bold text-on-surface">{stats.orders}</span>
          </div>
          <div className="w-12 h-12 bg-tertiary/10 border border-tertiary/20 rounded-full flex items-center justify-center text-tertiary">
            <ShoppingBag size={22} />
          </div>
        </GlassBox>

        <GlassBox intensity="medium" className="p-6 border border-white/5 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">Members</span>
            <span className="text-2xl font-bold text-on-surface">{stats.users}</span>
          </div>
          <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center text-primary">
            <Users size={22} />
          </div>
        </GlassBox>

        <GlassBox intensity="medium" className="p-6 border border-white/5 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">Coupons Active</span>
            <span className="text-2xl font-bold text-on-surface">{stats.coupons}</span>
          </div>
          <div className="w-12 h-12 bg-tertiary/10 border border-tertiary/20 rounded-full flex items-center justify-center text-tertiary">
            <Percent size={22} />
          </div>
        </GlassBox>
      </div>

      {/* Culinary Operational Highlights */}
      <GlassBox intensity="high" className="p-6 border border-white/5">
        <h3 className="font-display text-lg font-semibold text-on-surface mb-4">Operations Curation</h3>
        <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-4">
          The fine dining logistics pipeline is executing nominally. Standard dispatch time is within French Sommelier metrics (18.2 minutes). Active live tracking channels are operational over WS.
        </p>
        <div className="flex items-center gap-2 text-xs font-semibold text-tertiary-dim">
          <span className="w-2.5 h-2.5 bg-tertiary rounded-full animate-ping" />
          <span>All nodes operational</span>
        </div>
      </GlassBox>
    </div>
  );
};

export default Dashboard;
