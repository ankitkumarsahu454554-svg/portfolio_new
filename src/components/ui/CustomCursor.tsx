'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouchDevice, useMediaQuery } from '@/hooks/useMediaQuery';

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'view' | 'open' | 'drag'>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 26, stiffness: 360, mass: 0.22 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (isTouch || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        const val = cursorTarget.getAttribute('data-cursor');
        if (val === 'view' || val === 'open' || val === 'drag') {
          setCursorType(val);
          return;
        }
      }

      const interactive = target.closest('a, button, input, textarea, select');
      if (interactive) {
        setCursorType('pointer');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isTouch, prefersReducedMotion, isVisible, mouseX, mouseY]);

  if (isTouch || prefersReducedMotion) return null;

  const isExpanded = cursorType !== 'default';
  const labelText =
    cursorType === 'view' ? 'VIEW' : cursorType === 'open' ? 'OPEN' : cursorType === 'drag' ? 'DRAG' : '';

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border-2 select-none"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: isExpanded ? '0 8px 24px -4px rgba(241, 45, 54, 0.35)' : 'none',
        }}
        animate={{
          width: labelText ? 58 : isExpanded ? 40 : 24,
          height: labelText ? 58 : isExpanded ? 40 : 24,
          borderColor: isExpanded ? '#F12D36' : 'rgba(255, 101, 0, 0.38)',
          backgroundColor: labelText
            ? '#F12D36'
            : isExpanded
            ? 'rgba(255, 101, 0, 0.12)'
            : 'transparent',
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: 'spring', damping: 24, stiffness: 340 }}
      >
        {labelText && (
          <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-white uppercase">
            {labelText}
          </span>
        )}
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#F12D36]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible && !labelText ? 1 : 0,
          scale: isExpanded ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
