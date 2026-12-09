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
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border select-none backdrop-blur-[1px]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: isExpanded ? '0 0 22px rgba(34, 211, 238, 0.35)' : 'none',
        }}
        animate={{
          width: labelText ? 58 : isExpanded ? 42 : 24,
          height: labelText ? 58 : isExpanded ? 42 : 24,
          borderColor: isExpanded ? '#22D3EE' : 'rgba(245, 247, 250, 0.25)',
          backgroundColor: labelText
            ? 'rgba(34, 211, 238, 0.16)'
            : isExpanded
            ? 'rgba(34, 211, 238, 0.07)'
            : 'transparent',
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: 'spring', damping: 24, stiffness: 340 }}
      >
        {labelText && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.16em] text-[#22D3EE] uppercase">
            {labelText}
          </span>
        )}
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]"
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
