import React from 'react';
import { motion } from 'framer-motion';
import { cardHover } from '../../animations/variants';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  padding = 'md',
  hoverable = false 
}) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-8'
  };

  const Component = hoverable ? motion.div : 'div';
  const motionProps = hoverable ? { variants: cardHover, whileHover: "hover" } : {};

  return (
    <Component
      {...motionProps}
      className={`bg-white rounded-sm border border-soft-sage ${paddingClasses[padding]} ${className} 
        ${hoverable ? 'group hover:-translate-y-[2px] hover:scale-[1.03] hover:border-asset-teal transition-all duration-200 ease-out cursor-pointer shadow-none hover:shadow-[0_8px_24px_-12px_rgba(35,83,71,0.2)]' : ''}
      `}
    >
      {children}
    </Component>
  );
};
