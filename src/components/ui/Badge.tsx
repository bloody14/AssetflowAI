import React from 'react';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'default', children, className = '' }) => {
  const variantStyles = {
    default: 'border-border text-text-secondary bg-white',
    success: 'border-green text-green bg-white',
    warning: 'border-amber text-amber bg-white',
    danger: 'border-rust text-rust bg-white',
    info: 'border-blue text-blue bg-white'
  };

  return (
    <span className={`inline-flex items-center px-1.5 py-0.5 border rounded-sm text-[10px] uppercase font-mono font-medium tracking-wider shadow-sm ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};
