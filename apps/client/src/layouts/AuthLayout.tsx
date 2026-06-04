import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { GlassBox } from '@gourmet/ui';

export const AuthLayout: React.FC = () => {
  const { isAuthenticated } = useAuth();

  // Redirect to home if already logged in
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-bg px-4 py-12 relative overflow-hidden">
      {/* Decorative luxury glowing backgrounds */}
      <div className="absolute w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -top-48 -left-48 pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] bg-tertiary/5 rounded-full blur-[120px] -bottom-48 -right-48 pointer-events-none" />

      <GlassBox intensity="high" className="w-full max-w-md p-8 border border-white/5 shadow-2xl relative z-10">
        <div className="flex flex-col items-center gap-2 mb-8 text-center">
          <span className="font-display text-2xl font-bold tracking-wider text-on-surface">
            GOURMET <span className="text-primary font-light">MOTION</span>
          </span>
          <span className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold">
            Fine Dining Logistical Network
          </span>
        </div>
        <Outlet />
      </GlassBox>
    </div>
  );
};

export default AuthLayout;
