'use client';

import React, { useEffect, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_';

interface TextScrambleProps {
  text: string;
  className?: string;
  durationMs?: number;
  delayMs?: number;
}

export function TextScramble({
  text,
  className = '',
  durationMs = 700,
  delayMs = 150,
}: TextScrambleProps) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion) {
      setOutput(text);
      return;
    }

    let rafId = 0;
    const startDelay = setTimeout(() => {
      const startTime = performance.now();

      const update = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const revealCount = Math.floor(progress * text.length);

        let nextText = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ' || ch === '•' || ch === '&') {
            nextText += ch;
          } else if (i < revealCount) {
            nextText += ch;
          } else {
            nextText += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }

        setOutput(nextText);

        if (progress < 1) {
          rafId = requestAnimationFrame(update);
        } else {
          setOutput(text);
        }
      };

      rafId = requestAnimationFrame(update);
    }, delayMs);

    return () => {
      clearTimeout(startDelay);
      cancelAnimationFrame(rafId);
    };
  }, [text, durationMs, delayMs, prefersReducedMotion]);

  return <span className={className}>{output}</span>;
}
