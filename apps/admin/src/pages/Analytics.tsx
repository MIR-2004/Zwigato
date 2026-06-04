import React from 'react';
import { GlassBox } from '@gourmet/ui';
import { BarChart3, TrendingUp, TrendingDown } from 'lucide-react';

export const Analytics: React.FC = () => {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
        <h1 className="font-display text-3xl font-semibold text-on-surface">Analytics Cellar</h1>
        <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Logistical Sales Statistics</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <GlassBox intensity="medium" className="p-6 border border-white/5 flex flex-col gap-4">
          <h3 className="font-display text-base font-semibold text-on-surface flex items-center gap-2">
            <TrendingUp size={16} className="text-tertiary" />
            <span>Seasonal Growth</span>
          </h3>
          <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
            Gastronomy orders increased by <strong>18.4%</strong> this seasonal crop cycle. Wagyu tataki reduces with high consistency across Tokyo/Paris dispatch nodes.
          </p>
        </GlassBox>

        <GlassBox intensity="medium" className="p-6 border border-white/5 flex flex-col gap-4">
          <h3 className="font-display text-base font-semibold text-on-surface flex items-center gap-2">
            <BarChart3 size={16} className="text-primary" />
            <span>Couriers Yields</span>
          </h3>
          <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
            Haute dispatch couriers achieve <strong>98.7%</strong> safety confirmation marks, maintaining cellar freshness reductions.
          </p>
        </GlassBox>
      </div>
    </div>
  );
};

export default Analytics;
