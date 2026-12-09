'use client';

import React, { useRef, useState } from 'react';
import { useIsTouchDevice, useMediaQuery } from '@/hooks/useMediaQuery';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  enableTilt?: boolean;
  className?: string;
}

export function SpotlightCard({
  children,
  spotlightColor = 'rgba(255, 184, 0, 0.16)',
  enableTilt = false,
  className = '',
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });

    if (enableTilt) {
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      setTilt({
        rx: -ny * 5,
        ry: nx * 5,
      });
    }
  };

  const handleMouseEnter = () => {
    if (!isTouch && !prefersReducedMotion) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          enableTilt && isHovered
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : undefined,
        transition:
          'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      className={`relative overflow-hidden rounded-3xl border-[1.5px] border-[#E9DCCF] bg-[#FFFFFF] shadow-[0_14px_36px_-14px_rgba(53,38,31,0.08)] hover:border-[#FF642D]/60 hover:shadow-[0_22px_48px_-16px_rgba(255,100,45,0.18)] ${className}`}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
