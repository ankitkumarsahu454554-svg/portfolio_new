'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';

interface SectionHeaderProps {
  index: string;
  tag: string;
  title: string;
  subtitle?: string;
  description?: string;
  className?: string;
}

/**
 * Expressive editorial section header with fiery red-orange gradient highlights.
 */
export function SectionHeader({
  index,
  tag,
  title,
  subtitle,
  description,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`mb-10 sm:mb-14 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-center gap-3 mb-4"
      >
        <Badge variant="electric" dot>
          {index} — {tag}
        </Badge>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="h-[2px] w-16 sm:w-24 origin-left rounded-full bg-gradient-to-r from-[#F12D36] via-[#FF6500] to-[#FFD43B]"
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#342923] leading-[1.03]"
      >
        {title}{' '}
        {subtitle && (
          <span className="text-gradient-fire inline-block">{subtitle}</span>
        )}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-2xl text-base sm:text-lg text-[#74645C] leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
