'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const seen = sessionStorage.getItem('aks_2100_preloader_seen');
    if (prefersReducedMotion || seen) {
      setLoading(false);
      onComplete?.();
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem('aks_2100_preloader_seen', 'true');
            onComplete?.();
          }, 160);
          return 100;
        }
        const step = Math.floor(Math.random() * 22) + 18;
        return Math.min(prev + step, 100);
      });
    }, 50);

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
            transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#030405] text-[#F5F7FA] select-none overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center space-y-5 px-6 max-w-xs w-full">
            <span className="font-heading text-xs tracking-[0.32em] uppercase text-[#9AA5B5]">
              Ankit Kumar Sahu
            </span>

            <div className="font-display text-6xl tracking-wider text-[#F5F7FA] flex items-baseline">
              <span>{String(progress).padStart(2, '0')}</span>
              <span className="font-mono text-sm text-[#38D9FF] ml-1.5">%</span>
            </div>

            <div className="w-full h-[1px] bg-white/10 overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#38D9FF] to-[#C7FF55]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.08 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
