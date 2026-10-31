import React from 'react';

interface StatusBadgeProps {
  label: string;
  variant?: 'accent' | 'subtle' | 'neutral' | 'warning';
  dot?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant = 'accent',
  dot = true,
  className = '',
}) => {
  const getColors = () => {
    switch (variant) {
      case 'accent':
        return 'bg-accent/10 text-accent border-accent/30';
      case 'subtle':
        return 'bg-[#202329] text-text-secondary border-border-subtle';
      case 'warning':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'neutral':
      default:
        return 'bg-[#252930] text-text-primary border-border-subtle';
    }
  };

  const getDotColor = () => {
    switch (variant) {
      case 'accent':
        return 'bg-accent shadow-[0_0_6px_#A3E635]';
      case 'warning':
        return 'bg-amber-400 shadow-[0_0_6px_#F59E0B]';
      default:
        return 'bg-text-secondary';
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono tracking-wide rounded-sm border uppercase ${getColors()} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${getDotColor()}`} />}
      {label}
    </span>
  );
};
