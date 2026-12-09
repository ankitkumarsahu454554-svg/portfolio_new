'use client';

import React, { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface FloatingTile {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  skew: number;
  color: string;
  alpha: number;
}

interface LightDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

const TILE_PALETTE = [
  'rgba(255, 184, 0, ',   // Golden yellow
  'rgba(255, 225, 90, ',  // Bright lemon
  'rgba(255, 100, 45, ',  // Vibrant orange
  'rgba(243, 108, 85, ',  // Coral
  'rgba(255, 225, 198, ', // Peach
];

export function NeuralFlowCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let isRunning = !document.hidden;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width * 0.5;
    let mouseY = height * 0.4;

    const createScene = (w: number, h: number) => {
      const isMobile = w < 768;
      const tileCount = isMobile ? 10 : 20;
      const dotCount = isMobile ? 16 : 34;

      const tiles: FloatingTile[] = [];
      for (let i = 0; i < tileCount; i++) {
        const size = isMobile ? 38 + Math.random() * 64 : 56 + Math.random() * 110;
        tiles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          w: size * (1.1 + Math.random() * 0.5),
          h: size * (0.45 + Math.random() * 0.35),
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.16,
          skew: -0.45 + (Math.random() - 0.5) * 0.15,
          color: TILE_PALETTE[i % TILE_PALETTE.length],
          alpha: 0.08 + Math.random() * 0.12,
        });
      }

      const dots: LightDot[] = [];
      for (let i = 0; i < dotCount; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.28,
          r: 1.4 + Math.random() * 1.8,
          color: i % 2 === 0 ? '#FF642D' : '#FFB800',
        });
      }

      return { tiles, dots };
    };

    let { tiles, dots } = createScene(width, height);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      ({ tiles, dots } = createScene(width, height));
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const render = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      const offsetX = (mouseX / Math.max(width, 1) - 0.5) * 18;
      const offsetY = (mouseY / Math.max(height, 1) - 0.5) * 12;

      // Draw translucent perspective-skewed geometric tiles (inspired by reference 2)
      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        if (!prefersReducedMotion) {
          t.x += t.vx;
          t.y += t.vy;
          if (t.x < -t.w) t.x = width + 20;
          if (t.x > width + t.w) t.x = -t.w;
          if (t.y < -t.h) t.y = height + 20;
          if (t.y > height + t.h) t.y = -t.h;
        }

        ctx.save();
        ctx.translate(t.x + offsetX * 0.4, t.y + offsetY * 0.4);
        ctx.transform(1, 0, t.skew, 0.72, 0, 0);
        ctx.fillStyle = `${t.color}${t.alpha})`;
        ctx.strokeStyle = `${t.color}${Math.min(t.alpha + 0.16, 0.35)})`;
        ctx.lineWidth = 1;
        ctx.fillRect(0, 0, t.w, t.h);
        ctx.strokeRect(0, 0, t.w, t.h);
        ctx.restore();
      }

      // Draw gentle floating light motes & short geometric connectors
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (!prefersReducedMotion) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > width) d.vx *= -1;
          if (d.y < 0 || d.y > height) d.vy *= -1;
        }

        for (let j = i + 1; j < dots.length; j++) {
          const d2 = dots[j];
          const dx = d.x - d2.x;
          const dy = d.y - d2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(255, 140, 25, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = d.color;
        ctx.globalAlpha = 0.48;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!prefersReducedMotion && isRunning) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isRunning = false;
        cancelAnimationFrame(animationFrameId);
      } else {
        isRunning = true;
        if (!prefersReducedMotion) {
          animationFrameId = requestAnimationFrame(render);
        }
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    render();

    return () => {
      isRunning = false;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none block h-full w-full ${className || ''}`}
      aria-hidden="true"
    />
  );
}
