import React from 'react';

interface GlassBoxProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
}

export const GlassBox: React.FC<GlassBoxProps> = ({
  children,
  className = '',
  intensity = 'medium'
}) => {
  const baseStyle = "rounded-2xl border border-white/8 shadow-2xl";
  
  const intensities = {
    low: "bg-[#131313]/50 backdrop-blur-[8px]",
    medium: "bg-[#131313]/70 backdrop-blur-[20px]",
    high: "bg-[#131313]/85 backdrop-blur-[30px] border-white/12"
  };

  return (
    <div className={`${baseStyle} ${intensities[intensity]} ${className}`}>
      {children}
    </div>
  );
};
