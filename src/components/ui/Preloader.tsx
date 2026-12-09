'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const seen = sessionStorage.getItem('nc_preloader_seen');
    if (prefersReducedMotion || seen) {
      setLoading(false);
      onComplete?.();
      return;
    }

    // Complete boot sequence in ~950ms (<= 1.2s max)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem('nc_preloader_seen', 'true');
            onComplete?.();
          }, 140);
          return 100;
        }
        const step = Math.floor(Math.random() * 20) + 16;
        return Math.min(prev + step, 100);
      });
    }, 55);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -16,
            transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#05070A] text-[#F5F7FA] select-none overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center space-y-5 px-6 max-w-xs w-full">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] uppercase text-[#22D3EE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635] animate-ping" />
              <span>INITIALIZING...</span>
            </div>

            <div className="font-heading text-6xl font-bold tracking-tight text-[#F5F7FA] flex items-baseline">
              <span>{String(progress).padStart(2, '0')}</span>
              <span className="font-mono text-lg text-[#22D3EE] ml-1.5">%</span>
            </div>

            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#22D3EE] to-[#A3E635]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.08 }}
              />
            </div>

            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9AA4B2]">
              ANKIT KUMAR SAHU
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
