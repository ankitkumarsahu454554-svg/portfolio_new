'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

interface ResearchPaperSubsectionProps {
  title: string;
  status: string;
  variant?: 'on-gradient' | 'surface';
  compact?: boolean;
  animateOnMount?: boolean;
}

/**
 * Dedicated Research Paper subsection displayed inside a project card or detail view.
 */
export function ResearchPaperSubsection({
  title,
  status,
  variant = 'surface',
  compact = false,
  animateOnMount = false,
}: ResearchPaperSubsectionProps) {
  const prefersReduced = useReducedMotion();

  const surfaceClasses =
    variant === 'on-gradient'
      ? 'bg-white border-white/80 shadow-[0_14px_34px_rgba(52,41,35,0.14)]'
      : 'bg-gradient-to-br from-white via-[#FFF9F5] to-[#FFE1D2]/40 border-[#F12D36]/25 shadow-[0_10px_28px_rgba(241,45,54,0.06)]';

  const motionProps = prefersReduced
    ? {}
    : animateOnMount
    ? {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      }
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' as const },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <motion.div
      {...motionProps}
      aria-label="Research Paper"
      className={`relative overflow-hidden rounded-2xl border ${surfaceClasses} ${
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      }`}
    >
      {/* Left accent bar */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#F12D36] via-[#FF6500] to-[#FFD43B]"
      />

      {/* Subtle decorative geometric lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 80"
        fill="none"
        className="pointer-events-none absolute -right-2 -top-2 h-20 w-28 opacity-40"
      >
        <circle cx="96" cy="20" r="34" stroke="#FF6500" strokeWidth="1" strokeDasharray="4 5" />
        <circle cx="96" cy="20" r="20" stroke="#FFD43B" strokeWidth="1.25" />
      </svg>

      <div className="relative z-10 pl-2 sm:pl-3 space-y-3">
        {/* Header row: Section label + Status badge */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#F12D36]/25 bg-[#FFE1D2] text-[#F12D36]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F12D36]">
              Research Paper
            </h4>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F12D36]/25 bg-gradient-to-r from-[#F12D36] to-[#FF6500] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm">
            <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD43B] opacity-80" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFD43B]" />
            </span>
            <span>{status}</span>
          </span>
        </div>

        {/* Exact Research Paper Title */}
        <p
          className={`font-heading font-semibold tracking-tight text-[#342923] leading-[1.35] break-words ${
            compact
              ? 'text-sm sm:text-base md:text-[1.05rem]'
              : 'text-base sm:text-lg md:text-[1.2rem]'
          }`}
        >
          {title}
        </p>

        {/* Bottom hairline accent */}
        <div
          aria-hidden="true"
          className="h-[2px] w-16 rounded-full bg-gradient-to-r from-[#F12D36] via-[#FF6500] to-[#FFD43B]"
        />
      </div>
    </motion.div>
  );
}
