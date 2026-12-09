import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'lime' | 'electric' | 'neutral' | 'outline';
  dot?: boolean;
  pulse?: boolean;
}

export function Badge({
  children,
  variant = 'neutral',
  dot = false,
  pulse = false,
  className,
  ...props
}: BadgeProps) {
  const variantClasses = {
    lime: 'bg-[#FFF0B3] text-[#35261F] border-[#FFB800]/50',
    electric: 'bg-[#FFE1C6] text-[#35261F] border-[#FF642D]/40',
    neutral: 'bg-white text-[#69554C] border-[#E9DCCF]',
    outline: 'bg-white/80 text-[#69554C] border-[#E9DCCF]',
  };

  const dotClasses = {
    lime: 'bg-[#FFB800]',
    electric: 'bg-[#FF642D]',
    neutral: 'bg-[#FF642D]',
    outline: 'bg-[#FF642D]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          {pulse && (
            <span
              className={cn(
                'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
                dotClasses[variant]
              )}
            />
          )}
          <span
            className={cn('relative inline-flex h-1.5 w-1.5 rounded-full', dotClasses[variant])}
          />
        </span>
      )}
      {children}
    </span>
  );
}
