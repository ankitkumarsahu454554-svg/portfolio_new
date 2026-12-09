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
    <div className={cn('relative mb-12 md:mb-18', className)}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.2em] text-[#38D9FF] font-semibold">
            {index}
          </span>
          <span className="h-3 w-[1px] bg-white/15" aria-hidden="true" />
          <Badge variant="outline" className="text-[10px]">
            {tag}
          </Badge>
        </div>
        {subtitle && (
          <span className="font-mono text-xs tracking-[0.16em] text-[#9AA5B5] uppercase">
            {subtitle}
          </span>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-end">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F5F7FA] lg:col-span-8 leading-[1.08]">
          {title}
        </h2>
        {description && (
          <p className="font-sans text-sm sm:text-base leading-relaxed text-[#9AA5B5] lg:col-span-4">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
