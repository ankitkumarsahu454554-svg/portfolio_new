'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const seen = sessionStorage.getItem('bf_2100_preloader_seen');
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
            sessionStorage.setItem('bf_2100_preloader_seen', 'true');
            onComplete?.();
          }, 140);
          return 100;
        }
        const step = Math.floor(Math.random() * 20) + 18;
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
            y: -18,
            transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#FFFFFF] text-[#342923] select-none overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center space-y-5 px-6 max-w-xs w-full">
            <span className="font-mono text-xs font-bold tracking-[0.22em] uppercase text-[#F12D36]">
              Ankit Kumar Sahu
            </span>

            <div className="font-display text-7xl tracking-wider text-[#342923] flex items-baseline">
              <span>{String(progress).padStart(2, '0')}</span>
              <span className="font-mono text-lg text-[#FF6500] ml-1.5">%</span>
            </div>

            <div className="w-full h-1.5 bg-[#FFF2E8] rounded-full overflow-hidden relative border border-[#F0DFD3]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#F12D36] via-[#FF6500] to-[#FFD43B]"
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
