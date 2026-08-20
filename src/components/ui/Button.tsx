import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { scalePress } from '../../animations/variants';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  children,
  className = '',
  icon,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded transition-colors font-medium focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-forest text-paper-mint hover:bg-asset-teal',
    secondary: 'bg-white text-deep-ink border border-soft-sage hover:bg-paper-mint',
    ghost: 'bg-transparent text-deep-ink hover:bg-paper-mint',
    danger: 'bg-deep-ink text-white border border-deep-ink hover:bg-deep-ink/90'
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-[13px]',
    md: 'px-4 py-2 text-[14px]',
    lg: 'px-6 py-3 text-[15px]'
  };

  return (
    <motion.button
      variants={scalePress}
      whileTap="tap"
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled || loading}
      {...(props as any)}
    >
      {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {!loading && icon && <span className="mr-2">{icon}</span>}
      {children}
    </motion.button>
  );
};
