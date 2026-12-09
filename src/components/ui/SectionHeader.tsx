import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from './Badge';
import { TextScramble } from './TextScramble';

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
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.2em] text-[#22D3EE] font-semibold">
            {index}
          </span>
          <span className="h-3 w-[1px] bg-white/15" aria-hidden="true" />
          <Badge variant="outline" className="text-[10px]">
            <TextScramble text={tag} delayMs={80} durationMs={550} />
          </Badge>
        </div>
        {subtitle && (
          <span className="font-mono text-xs tracking-[0.16em] text-[#9AA4B2] uppercase">
            {subtitle}
          </span>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-end">
        <h2 className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.03em] text-[#F5F7FA] lg:col-span-8 leading-[1.06]">
          {title}
        </h2>
        {description && (
          <p className="font-sans text-sm sm:text-base leading-relaxed text-[#9AA4B2] lg:col-span-4">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
