'use client';

import React, { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface GeoShape {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  kind: 'square' | 'ring' | 'diamond';
  color: string;
  alpha: number;
}

interface BrightNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

const BRIGHT_COLORS = ['#F12D36', '#FF6500', '#FF8A00', '#FFD43B', '#FF7669'];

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

    const buildScene = (w: number, h: number) => {
      const isMobile = w < 768;
      const shapeCount = isMobile ? 10 : 18;
      const nodeCount = isMobile ? 18 : 38;

      const shapes: GeoShape[] = [];
      const kinds: GeoShape['kind'][] = ['square', 'ring', 'diamond'];
      for (let i = 0; i < shapeCount; i++) {
        shapes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: isMobile ? 18 + Math.random() * 28 : 26 + Math.random() * 48,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.25,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.008,
          kind: kinds[i % kinds.length],
          color: BRIGHT_COLORS[i % BRIGHT_COLORS.length],
          alpha: 0.14 + Math.random() * 0.12,
        });
      }

      const nodes: BrightNode[] = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.38,
          r: 2 + Math.random() * 2,
          color: BRIGHT_COLORS[i % BRIGHT_COLORS.length],
        });
      }

      return { shapes, nodes };
    };

    let { shapes, nodes } = buildScene(width, height);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      ({ shapes, nodes } = buildScene(width, height));
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const render = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      const px = (mouseX / Math.max(width, 1) - 0.5) * 24;
      const py = (mouseY / Math.max(height, 1) - 0.5) * 16;

      // Floating geometric outlines & translucent shapes
      for (let i = 0; i < shapes.length; i++) {
        const s = shapes[i];
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.rot += s.vrot;
          if (s.x < -s.size) s.x = width + s.size;
          if (s.x > width + s.size) s.x = -s.size;
          if (s.y < -s.size) s.y = height + s.size;
          if (s.y > height + s.size) s.y = -s.size;
        }

        ctx.save();
        ctx.translate(s.x + px * 0.5, s.y + py * 0.5);
        ctx.rotate(s.rot);
        ctx.globalAlpha = s.alpha;
        ctx.strokeStyle = s.color;
        ctx.fillStyle = s.color;
        ctx.lineWidth = 1.6;

        if (s.kind === 'ring') {
          ctx.beginPath();
          ctx.arc(0, 0, s.size * 0.5, 0, Math.PI * 2);
          ctx.stroke();
        } else if (s.kind === 'diamond') {
          ctx.rotate(Math.PI / 4);
          ctx.globalAlpha = s.alpha * 0.45;
          ctx.fillRect(-s.size * 0.38, -s.size * 0.38, s.size * 0.76, s.size * 0.76);
          ctx.globalAlpha = s.alpha;
          ctx.strokeRect(-s.size * 0.38, -s.size * 0.38, s.size * 0.76, s.size * 0.76);
        } else {
          ctx.globalAlpha = s.alpha * 0.35;
          ctx.fillRect(-s.size * 0.4, -s.size * 0.4, s.size * 0.8, s.size * 0.8);
          ctx.globalAlpha = s.alpha;
          ctx.strokeRect(-s.size * 0.4, -s.size * 0.4, s.size * 0.8, s.size * 0.8);
        }
        ctx.restore();
      }

      // Bright network connectors & nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          const dx = mouseX - n.x;
          const dy = mouseY - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150 && dist > 1) {
            const push = (1 - dist / 150) * 1.1;
            n.x -= (dx / dist) * push;
            n.y -= (dy / dist) * push;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const cdx = n.x - n2.x;
          const cdy = n.y - n2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
          if (cdist < 140) {
            ctx.strokeStyle = `rgba(255, 101, 0, ${(1 - cdist / 140) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.color;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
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
