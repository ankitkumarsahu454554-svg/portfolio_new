'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface ClickBurst {
  id: number;
  x: number;
  y: number;
}

const SPARK_COUNT = 8;
const SPARK_COLORS = ['#F12D36', '#FF6500', '#FFD43B', '#FF8A00'] as const;
const BURST_LIFETIME_MS = 650;
const MAX_BURSTS = 8;

/**
 * Global non-blocking click/tap feedback effect matching the portfolio's
 * bright red, orange, and yellow palette.
 */
export function ClickEffect() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [bursts, setBursts] = useState<ClickBurst[]>([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerDown = (e: PointerEvent) => {
      // Ignore right-clicks / middle-clicks on mouse while allowing touch & pen taps
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const id = ++nextIdRef.current;
      const burst: ClickBurst = { id, x: e.clientX, y: e.clientY };

      setBursts((prev) => [...prev.slice(-(MAX_BURSTS - 1)), burst]);

      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
        timersRef.current = timersRef.current.filter((t) => t !== timer);
      }, BURST_LIFETIME_MS);

      timersRef.current.push(timer);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[10005] overflow-hidden"
      aria-hidden="true"
    >
      <style>{`
        @keyframes click-burst-flash {
          0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(1.7); opacity: 0; }
        }
        @keyframes click-burst-ring {
          0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0.95; }
          100% { transform: translate(-50%, -50%) scale(1.75); opacity: 0; }
        }
        @keyframes click-burst-ring-inner {
          0% { transform: translate(-50%, -50%) scale(0.15); opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
        }
        @keyframes click-burst-spark {
          0% { transform: translate(-50%, -50%) translate3d(0, 0, 0) scale(1); opacity: 0.95; }
          100% { transform: translate(-50%, -50%) translate3d(var(--dx), var(--dy), 0) scale(0.15); opacity: 0; }
        }
      `}</style>

      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="pointer-events-none fixed"
          style={{ left: burst.x, top: burst.y }}
        >
          {/* Soft center flash */}
          <span
            className="absolute block h-9 w-9 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 101, 0, 0.36) 0%, rgba(241, 45, 54, 0.16) 50%, transparent 100%)',
              animation: 'click-burst-flash 420ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
          />

          {/* Primary red-orange expanding ring */}
          <span
            className="absolute block h-11 w-11 rounded-full border-2 border-[#F12D36]"
            style={{
              animation: 'click-burst-ring 560ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
          />

          {/* Secondary golden-yellow delayed ring */}
          <span
            className="absolute block h-8 w-8 rounded-full border-2 border-[#FFD43B]"
            style={{
              animation: 'click-burst-ring-inner 500ms cubic-bezier(0.16, 1, 0.3, 1) 60ms both',
            }}
          />

          {/* Radial micro-sparks */}
          {Array.from({ length: SPARK_COUNT }).map((_, i) => {
            const angle = (i * 360) / SPARK_COUNT;
            const rad = (angle * Math.PI) / 180;
            const distance = i % 2 === 0 ? 34 : 24;
            const dx = `${Math.round(Math.cos(rad) * distance)}px`;
            const dy = `${Math.round(Math.sin(rad) * distance)}px`;
            const color = SPARK_COLORS[i % SPARK_COLORS.length];

            return (
              <span
                key={i}
                className="absolute block h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: color,
                  ['--dx' as string]: dx,
                  ['--dy' as string]: dy,
                  animation: 'click-burst-spark 480ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
