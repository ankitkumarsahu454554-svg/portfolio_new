'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxItem {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Full-screen bright media lightbox with keyboard and touch swipe controls.
 */
export function Lightbox({ items, initialIndex = 0, isOpen, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [prevInitial, setPrevInitial] = useState(initialIndex);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  if (isOpen !== prevOpen || initialIndex !== prevInitial) {
    setPrevOpen(isOpen);
    setPrevInitial(initialIndex);
    if (isOpen) {
      setCurrentIndex(initialIndex);
    }
  }

  const handleNext = useCallback(() => {
    if (items.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const handlePrev = useCallback(() => {
    if (items.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex];

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={currentItem.title || currentItem.alt}
        className="fixed inset-0 z-[10002] flex items-center justify-center p-3 sm:p-6 select-none"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#FFF9F5]/95 backdrop-blur-2xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-6xl flex flex-col items-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="w-full flex items-center justify-between pb-3 text-xs font-mono text-[#74645C]">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#FFD43B] px-2.5 py-0.5 text-[#342923] font-bold tracking-wider">
                {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              {currentItem.title && (
                <span className="hidden sm:inline text-[#342923] font-semibold">
                  — {currentItem.title}
                </span>
              )}
            </div>

            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0DFD3] bg-white text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer shadow-sm"
              aria-label="Close Lightbox"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[78vh] rounded-3xl border border-[#F0DFD3] bg-white overflow-hidden shadow-[0_24px_60px_rgba(241,45,54,0.12)] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-full"
              >
                <Image
                  src={currentItem.src}
                  alt={currentItem.alt}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  quality={90}
                  priority
                  className="object-contain p-1 sm:p-2"
                />
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F0DFD3] bg-white/95 backdrop-blur-md text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer shadow-sm"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F0DFD3] bg-white/95 backdrop-blur-md text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer shadow-sm"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="w-full mt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#74645C]">
            <p className="text-center sm:text-left">
              {currentItem.caption || currentItem.alt}
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === currentIndex ? 'w-6 bg-[#F12D36]' : 'w-2 bg-[#F0DFD3] hover:bg-[#FF6500]'
                  }`}
                  aria-label={`Jump to image ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
