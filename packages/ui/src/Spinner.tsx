import React from 'react';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'tertiary';
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'medium',
  color = 'tertiary'
}) => {
  const sizeClasses = {
    small: "w-5 h-5 border-2",
    medium: "w-8 h-8 border-3",
    large: "w-12 h-12 border-4"
  };

  const colorClasses = {
    primary: "border-primary border-r-transparent",
    tertiary: "border-tertiary border-r-transparent"
  };

  return (
    <div className="flex justify-center items-center py-4">
      <div className={`animate-spin rounded-full border-solid ${sizeClasses[size]} ${colorClasses[color]}`} />
    </div>
  );
};
