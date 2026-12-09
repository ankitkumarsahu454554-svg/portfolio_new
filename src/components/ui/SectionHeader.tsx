import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from './Badge';

interface SectionHeaderProps {
  index: string;
  tag: string;
  title: string;
  subtitle?: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  tag,
  title,
  subtitle,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('relative mb-12 md:mb-16', className)}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9DCCF] pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.2em] text-[#FF642D] font-bold">
            {index}
          </span>
          <span className="h-3 w-[1.5px] bg-[#E9DCCF]" aria-hidden="true" />
          <Badge variant="electric" className="text-[10px]">
            {tag}
          </Badge>
        </div>
        {subtitle && (
          <span className="font-mono text-xs tracking-[0.16em] text-[#69554C] uppercase font-medium">
            {subtitle}
          </span>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-end">
        <h2 className="font-heading text-[clamp(2rem,4vw,3.35rem)] font-bold tracking-[-0.03em] text-[#35261F] lg:col-span-8 leading-[1.06]">
          {title}
        </h2>
        {description && (
          <p className="font-sans text-sm sm:text-base leading-relaxed text-[#69554C] lg:col-span-4">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
