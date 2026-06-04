import React from 'react';
import { Spinner } from '@gourmet/ui';

export const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-20 min-h-[400px]">
      <Spinner size="large" color="tertiary" />
    </div>
  );
};

export default Loader;
