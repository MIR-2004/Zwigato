import React, { useState } from 'react';
import { GlassBox } from '@gourmet/ui';
import { LayoutDashboard, ShoppingBag, Utensils, Users, BarChart3, Tag } from 'lucide-react';

// Pages
import Dashboard from './pages/Dashboard.jsx';
import Restaurants from './pages/Restaurants.jsx';
import Orders from './pages/Orders.jsx';
import UsersPage from './pages/Users.jsx';
import Analytics from './pages/Analytics.jsx';
import Coupons from './pages/Coupons.jsx';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders Queue', icon: ShoppingBag },
    { id: 'restaurants', label: 'Restaurants', icon: Utensils },
    { id: 'users', label: 'Users/Members', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'coupons', label: 'Coupons', icon: Tag }
  ];

  return (
    <div className="flex min-h-screen bg-bg">
      {/* Sidebar navigation */}
      <aside className="w-64 bg-surface-low border-r border-white/5 p-6 shrink-0 hidden md:block">
        <div className="flex flex-col gap-8 h-full">
          <div className="flex flex-col gap-1 text-center">
            <span className="font-display text-xl font-bold tracking-wider text-on-surface">
              GOURMET <span className="text-primary font-light">MOTION</span>
            </span>
            <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
              Admin Control Panel
            </span>
          </div>

          <nav className="flex flex-col gap-2">
            {navigation.map((item) => {
              const NavIcon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 w-full text-left py-3 px-4 rounded-lg text-sm font-semibold cursor-pointer transition-all duration-300 ${isActive
                      ? 'bg-primary text-on-surface shadow-[0_4px_10px_rgba(255,107,53,0.15)]'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'
                    }`}
                >
                  <NavIcon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow min-h-screen overflow-y-auto">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'restaurants' && <Restaurants />}
        {activeTab === 'orders' && <Orders />}
        {activeTab === 'users' && <UsersPage />}
        {activeTab === 'analytics' && <Analytics />}
        {activeTab === 'coupons' && <Coupons />}
      </main>
    </div>
  );
};

export default App;
