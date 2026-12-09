import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'lime' | 'electric' | 'neutral' | 'outline';
  dot?: boolean;
  pulse?: boolean;
}

const variantClasses: Record<NonNullable<BadgeProps['variant']>, string> = {
  lime: 'bg-[#FFD43B] text-[#342923] border-[#FF8A00]/45 shadow-sm',
  electric: 'bg-[#FFE1D2] text-[#F12D36] border-[#F12D36]/30',
  neutral: 'bg-[#FFF9F5] text-[#74645C] border-[#F0DFD3]',
  outline: 'bg-white text-[#FF6500] border-[#FF6500]/35',
};

const dotClasses: Record<NonNullable<BadgeProps['variant']>, string> = {
  lime: 'bg-[#F12D36]',
  electric: 'bg-[#F12D36]',
  neutral: 'bg-[#FF6500]',
  outline: 'bg-[#FF6500]',
};

/**
 * High-contrast pill badge styled for the Bright Colour Edition system.
 */
export function Badge({
  children,
  variant = 'neutral',
  dot = false,
  pulse = false,
  className = '',
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[11px] font-semibold tracking-wider uppercase select-none transition-colors duration-200 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {dot && (
        <span className="relative flex h-2 w-2 shrink-0">
          {pulse && (
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotClasses[variant]}`}
            />
          )}
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${dotClasses[variant]}`}
          />
        </span>
      )}
      {children}
    </span>
  );
}
