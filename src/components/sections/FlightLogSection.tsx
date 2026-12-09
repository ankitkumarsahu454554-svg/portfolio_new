'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { PUBLIC_FLIGHT_LOG_EVENTS, FlightLogEvent } from '@/data/events';
import { FlightLogModal } from './FlightLogModal';

export function FlightLogSection() {
  const [selectedEvent, setSelectedEvent] = useState<FlightLogEvent | null>(null);
  const [filterType, setFilterType] = useState<string>('ALL');

  const visibleEvents = useMemo(() => {
    if (filterType === 'ALL') return PUBLIC_FLIGHT_LOG_EVENTS;
    return PUBLIC_FLIGHT_LOG_EVENTS.filter((e) => e.type.toUpperCase() === filterType);
  }, [filterType]);

  return (
    <section
      id="flight-log"
      className="relative py-20 sm:py-28 border-t border-[#F0DFD3] bg-[#FFF9F5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] font-bold text-[#F12D36] uppercase mb-3 block">
              Verified Hackathons &amp; Workshops
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#342923]">
              Competitive &amp; Event Highlights
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {['ALL', 'HACKATHON', 'WORKSHOP'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  filterType === type
                    ? 'bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white'
                    : 'border border-[#F0DFD3] bg-white text-[#74645C] hover:border-[#FF6500] hover:text-[#342923]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {visibleEvents.map((event) => (
              <motion.div
                key={event.id}
                layoutId={`event-card-${event.id}`}
                onClick={() => setSelectedEvent(event)}
                className="group rounded-3xl border border-[#F0DFD3] bg-white p-6 shadow-sm hover:border-[#F12D36] transition-all cursor-pointer"
              >
                {event.images?.[0] && (
                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#FFF2E8] border border-[#F0DFD3] mb-5">
                    <Image
                      src={event.images[0].src}
                      alt={event.images[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="rounded-full bg-[#FFE1D2] text-[#F12D36] px-2.5 py-0.5 font-bold uppercase">
                      {event.type}
                    </span>
                    <span className="flex items-center gap-1 text-[#74645C]">
                      <Calendar className="w-3.5 h-3.5 text-[#FF6500]" />
                      {event.date}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#342923] group-hover:text-[#F12D36] transition-colors">
                    {event.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#74645C] line-clamp-2">
                    {event.summary}
                  </p>

                  <div className="pt-3 border-t border-[#F0DFD3] flex items-center justify-between text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-[#342923] font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6500]" />
                      {event.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#F12D36] font-bold">
                      <Award className="w-3.5 h-3.5" />
                      Details
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <FlightLogModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      </div>
    </section>
  );
}
