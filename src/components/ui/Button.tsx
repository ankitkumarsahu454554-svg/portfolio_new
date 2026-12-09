import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'terminal';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
  download?: string | boolean;
  withArrow?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      href,
      external = false,
      download,
      withArrow = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'group relative inline-flex items-center justify-center font-mono font-semibold uppercase tracking-[0.14em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF642D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8EC] disabled:opacity-50 disabled:pointer-events-none select-none rounded-full';

    const sizeClasses = {
      sm: 'text-[11px] px-4 py-2 gap-2',
      md: 'text-xs px-5 py-2.5 gap-2.5',
      lg: 'text-xs sm:text-sm px-7 py-3.5 gap-3',
    };

    const variantClasses = {
      primary:
        'bg-[#FF642D] text-white hover:bg-[#F36C55] shadow-[0_12px_28px_-6px_rgba(255,100,45,0.4)] hover:-translate-y-0.5 active:translate-y-0',
      secondary:
        'bg-[#FFF0B3] text-[#35261F] border border-[#FFB800] hover:bg-[#FFE15A] hover:-translate-y-0.5 active:translate-y-0',
      ghost:
        'bg-white text-[#35261F] border border-[#E9DCCF] hover:border-[#FF642D] hover:text-[#FF642D]',
      terminal:
        'bg-transparent text-[#69554C] hover:text-[#FF642D] border-b border-[#E9DCCF] hover:border-[#FF642D] rounded-none px-1 py-1',
    };

    const content = (
      <>
        <span>{children}</span>
        {withArrow && (
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        )}
      </>
    );

    if (href) {
      if (external || download) {
        return (
          <a
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            download={typeof download === 'string' ? download : download ? '' : undefined}
            className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
            data-cursor="pointer"
          >
            {content}
          </a>
        );
      }

      return (
        <Link
          href={href}
          className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
          data-cursor="pointer"
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
        data-cursor="pointer"
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
