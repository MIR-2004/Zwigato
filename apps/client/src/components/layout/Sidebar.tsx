import React from 'react';

export const Sidebar: React.FC = () => {
  return (
    <aside className="hidden lg:block w-64 bg-surface-low border-r border-white/5 p-6 h-[calc(100vh-100px)]">
      <div className="flex flex-col gap-6">
        <h4 className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">Haute Gastronomy</h4>
        <nav className="flex flex-col gap-4 text-sm font-semibold">
          <span className="text-primary hover:text-primary-dim cursor-pointer">Menu Collections</span>
          <span className="text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors">Michelin Cellars</span>
          <span className="text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors">Seasonal Curations</span>
          <span className="text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors">Logistical Analytics</span>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
