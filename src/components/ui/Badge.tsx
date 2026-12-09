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
    lime: 'bg-[#C7FF55]/10 text-[#C7FF55] border-[#C7FF55]/30',
    electric: 'bg-[#38D9FF]/10 text-[#38D9FF] border-[#38D9FF]/30',
    neutral: 'bg-[#0D1118] text-[#9AA5B5] border-white/10',
    outline: 'bg-transparent text-[#9AA5B5] border-white/15',
  };

  const dotClasses = {
    lime: 'bg-[#C7FF55]',
    electric: 'bg-[#38D9FF]',
    neutral: 'bg-[#9AA5B5]',
    outline: 'bg-[#38D9FF]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-[0.14em] uppercase backdrop-blur-sm',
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
