'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Calendar,
  MapPin,
  Award,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { FlightLogEvent } from '@/data/events';

interface FlightLogModalProps {
  event: FlightLogEvent | null;
  onClose: () => void;
}

export function FlightLogModal({ event, onClose }: FlightLogModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [event]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!event || !event.images || event.images.length <= 1) return;
      if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % event.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + event.images.length) % event.images.length);
      }
    };
    if (event) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [event, onClose]);

  return (
    <AnimatePresence>
      {event && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#342923]/35 backdrop-blur-xl"
          />

          <motion.div
            layoutId={`event-card-${event.id}`}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#F0DFD3] bg-white p-6 sm:p-9 shadow-[0_24px_60px_rgba(241,45,54,0.18)] z-10 space-y-6"
          >
            <div className="flex items-start justify-between border-b border-[#F0DFD3] pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="text-[#F12D36] font-bold uppercase">{event.type}</span>
                  <span className="text-[#F0DFD3]">•</span>
                  <span className="text-[#FF6500] font-bold uppercase">{event.myRole}</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#342923]">
                  {event.title}
                </h2>
                <p className="font-mono text-xs text-[#74645C] font-medium">{event.organizer}</p>
              </div>

              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0DFD3] bg-[#FFF9F5] text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer"
                aria-label="Close modal"
                data-cursor="pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#F0DFD3] bg-[#FFF9F5] p-3.5 font-mono text-xs text-[#74645C] font-medium">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#F12D36]" />
                <span>{event.date}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#FF6500]" />
                <span>{event.location}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-[#FF8A00]" />
                <span>Role: {event.myRole}</span>
              </div>
            </div>

            {event.images && event.images.length > 0 && (
              <div className="space-y-2">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#F0DFD3] bg-[#FFF9F5] flex items-center justify-center">
                  <Image
                    src={event.images[activeImageIndex].src}
                    alt={event.images[activeImageIndex].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-contain p-2"
                  />

                  {event.images.length > 1 && (
                    <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between pointer-events-none">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex((prev) => (prev - 1 + event.images.length) % event.images.length);
                        }}
                        className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#342923] hover:bg-[#F12D36] hover:text-white backdrop-blur-sm border border-[#F0DFD3] transition-colors cursor-pointer"
                        aria-label="Previous Image"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex((prev) => (prev + 1) % event.images.length);
                        }}
                        className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#342923] hover:bg-[#F12D36] hover:text-white backdrop-blur-sm border border-[#F0DFD3] transition-colors cursor-pointer"
                        aria-label="Next Image"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between px-1 text-xs font-mono text-[#74645C]">
                  <span className="italic line-clamp-1">{event.images[activeImageIndex].caption}</span>
                  {event.images.length > 1 && (
                    <span className="shrink-0 text-[#F12D36] font-bold">
                      {activeImageIndex + 1} / {event.images.length}
                    </span>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#F12D36]">
                Overview
              </h4>
              <p className="text-sm text-[#74645C] leading-relaxed">
                {event.summary}
              </p>
            </div>

            {event.whatIDid && event.whatIDid.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF6500]">
                  Technical Contributions &amp; Activities
                </h4>
                <ul className="space-y-2">
                  {event.whatIDid.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#74645C] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F12D36] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-[#FF8A00]/45 bg-[#FFD43B]/45 p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#F12D36] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[11px] font-bold uppercase text-[#342923] block mb-0.5">
                  Verified Outcome
                </span>
                <p className="text-xs text-[#342923] leading-relaxed font-medium">
                  {event.outcome}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F0DFD3] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {event.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-[#FFF2E8] border border-[#F0DFD3] font-mono text-[11px] text-[#342923] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 font-mono text-xs">
                {event.link && (
                  <a
                    href={event.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#F0DFD3] hover:border-[#F12D36] text-[#342923] hover:text-[#F12D36] transition-colors font-semibold"
                  >
                    <span>Event Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {event.certificateUrl && (
                  <a
                    href={event.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white font-bold transition-all shadow-sm hover:opacity-95"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
