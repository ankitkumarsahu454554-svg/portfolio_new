'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Maximize2 } from 'lucide-react';
import { PUBLIC_FLIGHT_LOG_EVENTS, FlightLogEvent } from '@/data/events';
import { FlightLogModal } from './FlightLogModal';

interface GalleryFrame {
  photoSrc: string;
  photoAlt: string;
  caption: string;
  eventTitle: string;
  eventRole: string;
  eventDate: string;
  event: FlightLogEvent;
}

export function PhotoReelStrip() {
  const [selectedEvent, setSelectedEvent] = useState<FlightLogEvent | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const galleryFrames: GalleryFrame[] = [];
  PUBLIC_FLIGHT_LOG_EVENTS.forEach((ev) => {
    if (ev.images && ev.images.length > 0) {
      ev.images.forEach((img) => {
        galleryFrames.push({
          photoSrc: img.src,
          photoAlt: img.alt,
          caption: img.caption,
          eventTitle: ev.title,
          eventRole: ev.myRole,
          eventDate: ev.date,
          event: ev,
        });
      });
    }
  });

  if (galleryFrames.length === 0) return null;

  const trackFrames = [...galleryFrames, ...galleryFrames];

  return (
    <section
      id="gallery-strip"
      className="relative py-16 sm:py-20 border-t border-[#F0DFD3] bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F12D36] block">
            Event Gallery
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#342923] mt-1">
            Verified Moments &amp; Awards
          </h2>
        </div>

        <span className="rounded-full bg-[#FFD43B] px-3.5 py-1 font-mono text-xs font-bold text-[#342923]">
          {galleryFrames.length} Photographs
        </span>
      </div>

      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          animate={isPaused ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          className="flex gap-5 w-max px-4"
        >
          {trackFrames.map((frame, i) => (
            <div
              key={`${frame.photoSrc}-${i}`}
              onClick={() => setSelectedEvent(frame.event)}
              className="group relative w-[290px] sm:w-[340px] rounded-2xl border border-[#F0DFD3] bg-[#FFF9F5] p-2.5 cursor-pointer hover:border-[#F12D36] transition-colors shrink-0"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <Image
                  src={frame.photoSrc}
                  alt={frame.photoAlt}
                  fill
                  sizes="340px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#342923] shadow-xs">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="pt-3 px-1 space-y-1">
                <p className="font-heading text-sm font-bold text-[#342923] line-clamp-1">
                  {frame.eventTitle}
                </p>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#74645C]">
                  <span>{frame.eventRole}</span>
                  <span className="inline-flex items-center gap-1 text-[#F12D36]">
                    <Calendar className="w-3 h-3" />
                    {frame.eventDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <FlightLogModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
