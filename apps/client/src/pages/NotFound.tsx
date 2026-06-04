import React from 'react';
import { Link } from 'react-router-dom';
import { GlassBox, Button } from '@gourmet/ui';

export const NotFound: React.FC = () => {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center flex items-center justify-center min-h-[60vh]">
      <GlassBox intensity="medium" className="p-12 border border-white/5 shadow-2xl flex flex-col gap-6 items-center">
        <h1 className="font-display text-6xl font-bold text-primary">404</h1>
        <h2 className="font-display text-2xl font-semibold text-on-surface">Page Deconstructed</h2>
        <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
          The requested sommelier cellar path does not exist. It may have been deconstructed or micro-seasonally updated.
        </p>
        <Link to="/">
          <Button variant="primary">Return to Curations</Button>
        </Link>
      </GlassBox>
    </div>
  );
};

export default NotFound;
