import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'hover';
}

export const Card: React.FC<CardProps> = ({ className, children, variant = 'default', ...props }) => {
  const variants = {
    default: 'rounded-2xl border border-gray-800/50 bg-gradient-to-br from-gray-900/90 to-black/80 p-6 shadow-2xl backdrop-blur-md bg-opacity-95',
    glass: 'rounded-2xl backdrop-blur-2xl bg-gray-900/30 border border-gray-800/30 shadow-2xl',
    hover: 'rounded-2xl border border-gray-800/50 bg-gradient-to-br from-gray-900/90 to-black/80 p-6 shadow-2xl backdrop-blur-md bg-opacity-95 hover:border-red-500/30 hover:shadow-red-500/20 hover:transform hover:-translate-y-1 transition-all duration-300'
  };

  return (
    <div
      className={cn(
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
