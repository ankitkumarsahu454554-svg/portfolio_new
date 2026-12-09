'use client';

import React, { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  isLime: boolean;
}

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

    let mouseX = -1000;
    let mouseY = -1000;

    const buildParticles = (w: number, h: number): Particle[] => {
      const isMobile = w < 768;
      const targetCount = isMobile
        ? Math.min(Math.floor((w * h) / 24000), 26)
        : Math.min(Math.floor((w * h) / 20000), 58);

      const arr: Particle[] = [];
      for (let i = 0; i < targetCount; i++) {
        const r = Math.random() * 1.4 + 0.9;
        arr.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          baseRadius: r,
          radius: r,
          isLime: i % 5 === 0,
        });
      }
      return arr;
    };

    let particles = buildParticles(width, height);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = buildParticles(width, height);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const render = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      const connectDist = width < 768 ? 115 : 150;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle cursor attraction/repulsion zone
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const interactRadius = 175;

          if (dist < interactRadius && dist > 1) {
            const strength = (1 - dist / interactRadius) * 0.65;
            if (dist < 75) {
              // Gentle repulsion close to cursor
              p.x -= (dx / dist) * strength * 1.2;
              p.y -= (dy / dist) * strength * 1.2;
            } else {
              // Gentle attraction in outer halo
              p.x += (dx / dist) * strength * 0.35;
              p.y += (dy / dist) * strength * 0.35;
            }
            p.radius = p.baseRadius * (1 + (1 - dist / interactRadius) * 1.1);
          } else {
            p.radius = p.baseRadius;
          }
        }

        // Draw connections to nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);

          if (cdist < connectDist) {
            const alpha = (1 - cdist / connectDist) * 0.22;
            ctx.strokeStyle =
              p.isLime || p2.isLime
                ? `rgba(163, 230, 53, ${alpha * 0.85})`
                : `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connection line to cursor if nearby
        if (mouseX > 0 && mouseY > 0) {
          const mdx = mouseX - p.x;
          const mdy = mouseY - p.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 165) {
            const mAlpha = (1 - mdist / 165) * 0.3;
            ctx.strokeStyle = `rgba(34, 211, 238, ${mAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.isLime
          ? 'rgba(163, 230, 53, 0.65)'
          : 'rgba(34, 211, 238, 0.58)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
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
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    render();

    return () => {
      isRunning = false;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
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
