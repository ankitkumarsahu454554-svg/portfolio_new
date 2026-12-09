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
    lime: 'bg-[#A3E635]/10 text-[#A3E635] border-[#A3E635]/30',
    electric: 'bg-[#22D3EE]/10 text-[#22D3EE] border-[#22D3EE]/30',
    neutral: 'bg-[#0B0F14] text-[#9AA4B2] border-white/[0.08]',
    outline: 'bg-transparent text-[#9AA4B2] border-white/[0.12]',
  };

  const dotClasses = {
    lime: 'bg-[#A3E635]',
    electric: 'bg-[#22D3EE]',
    neutral: 'bg-[#9AA4B2]',
    outline: 'bg-[#22D3EE]',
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
