import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 py-12 px-8 mt-auto bg-bg">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <span className="font-display text-lg font-bold tracking-wider text-on-surface">
            GOURMET <span className="text-primary font-light">MOTION</span>
          </span>
          <span className="text-xs text-on-surface-variant">
            Michelin-starred logistics, delivered directly to your collection room.
          </span>
        </div>
        <div className="flex gap-8 text-xs text-on-surface-variant font-semibold">
          <span className="hover:text-on-surface cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-on-surface cursor-pointer transition-colors">Terms of Service</span>
          <span className="hover:text-on-surface cursor-pointer transition-colors">Haute Logistics</span>
        </div>
        <div className="text-xs text-on-surface-variant">
          &copy; {new Date().getFullYear()} Gourmet Motion Inc. All culinary rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
