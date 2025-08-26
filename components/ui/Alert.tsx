import React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';

interface AlertProps {
  variant?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
}

const alertVariants = {
  success: {
    icon: CheckCircle,
    classes: 'bg-green-900/20 border-green-500/30 text-green-300 border',
    iconClasses: 'text-green-400'
  },
  error: {
    icon: XCircle,
    classes: 'bg-red-900/20 border-red-500/30 text-red-300 border',
    iconClasses: 'text-red-400'
  },
  warning: {
    icon: AlertCircle,
    classes: 'bg-yellow-900/20 border-yellow-500/30 text-yellow-300 border',
    iconClasses: 'text-yellow-400'
  },
  info: {
    icon: Info,
    classes: 'bg-blue-900/20 border-blue-500/30 text-blue-300 border',
    iconClasses: 'text-blue-400'
  }
};

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  message,
  onClose,
  className
}) => {
  const { icon: Icon, classes, iconClasses } = alertVariants[variant];

  return (
    <div className={cn(
      'rounded-lg p-4 backdrop-blur-sm',
      classes,
      className
    )}>
      <div className="flex items-start">
        <Icon className={cn('h-5 w-5 mt-0.5 mr-3 flex-shrink-0', iconClasses)} />
        
        <div className="flex-1">
          {title && (
            <h3 className="text-sm font-medium mb-1">{title}</h3>
          )}
          <p className="text-sm">{message}</p>
        </div>
        
        {onClose && (
          <button
            onClick={onClose}
            className="ml-3 flex-shrink-0 text-current hover:opacity-70 transition-opacity"
          >
            <XCircle className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
