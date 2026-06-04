import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  const baseStyle = "font-sans text-sm font-semibold py-3 px-6 rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ease-out active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed outline-none";
  
  const variants = {
    primary: "bg-primary text-on-surface shadow-[0_4px_12px_rgba(255,107,53,0.2)] hover:bg-[#ff8052] hover:shadow-[0_6px_20px_rgba(255,107,53,0.35)] hover:-translate-y-0.5",
    secondary: "bg-transparent text-on-surface border-2 border-on-surface hover:bg-on-surface/10 hover:border-primary-dim hover:text-primary-dim",
    ghost: "bg-transparent text-on-surface hover:text-primary-dim relative after:content-[''] after:absolute after:bottom-1 after:left-4 after:right-4 after:h-[2px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
