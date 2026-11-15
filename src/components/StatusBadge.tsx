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
        return 'bg-[#121619] text-[#A0AAA7] border-[#2A3335]';
      case 'warning':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'neutral':
      default:
        return 'bg-[#1A2024] text-[#F2F4F1] border-[#2A3335]';
    }
  };

  const getDotColor = () => {
    switch (variant) {
      case 'accent':
        return 'bg-accent shadow-[0_0_6px_#C5F467]';
      case 'warning':
        return 'bg-amber-400 shadow-[0_0_6px_#F59E0B]';
      default:
        return 'bg-[#A0AAA7]';
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono tracking-wide rounded-xs border uppercase ${getColors()} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${getDotColor()}`} />}
      {label}
    </span>
  );
};
