import { ReactNode } from 'react';

interface GlassBadgeProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
}

export function GlassBadge({
  children,
  variant = 'default',
  className = '',
}: GlassBadgeProps) {
  const variantClasses = {
    default: 'glass-badge',
    primary: 'glass-badge bg-blue-500/20 border-blue-500/30',
    success: 'glass-badge bg-green-500/20 border-green-500/30',
    warning: 'glass-badge bg-yellow-500/20 border-yellow-500/30',
    danger: 'glass-badge bg-red-500/20 border-red-500/30',
  };

  return (
    <span className={`${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}

