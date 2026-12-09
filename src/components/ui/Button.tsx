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
      'group relative inline-flex items-center justify-center font-mono font-medium uppercase tracking-[0.14em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070A] disabled:opacity-50 disabled:pointer-events-none select-none rounded-full';

    const sizeClasses = {
      sm: 'text-[11px] px-4 py-2 gap-2',
      md: 'text-xs px-5 py-2.5 gap-2.5',
      lg: 'text-xs sm:text-sm px-7 py-3.5 gap-3',
    };

    const variantClasses = {
      primary:
        'bg-[#22D3EE] text-[#05070A] font-semibold hover:bg-[#4de0f5] shadow-[0_0_24px_-4px_rgba(34,211,238,0.45)] hover:-translate-y-0.5 active:translate-y-0',
      secondary:
        'bg-[#0B0F14] text-[#F5F7FA] border border-white/[0.12] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] hover:-translate-y-0.5 active:translate-y-0',
      ghost:
        'bg-transparent text-[#9AA4B2] border border-white/[0.08] hover:border-white/25 hover:text-[#F5F7FA] hover:bg-white/[0.04]',
      terminal:
        'bg-transparent text-[#9AA4B2] hover:text-[#22D3EE] border-b border-white/20 hover:border-[#22D3EE] rounded-none px-1 py-1',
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
