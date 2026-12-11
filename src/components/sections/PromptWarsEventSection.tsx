'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Users,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Zap,
  Brain,
  Building,
  Award,
  Sparkles,
  FileCheck2,
  ArrowUpRight,
} from 'lucide-react';
import { Lightbox, LightboxItem } from '@/components/ui/Lightbox';
import { Container } from '@/components/ui/Container';

interface EventPhoto {
  src: string;
  alt: string;
  title: string;
  caption: string;
  tag: string;
}

interface EventData {
  id: string;
  eventNumber: string;
  title: string;
  highlightWord: string;
  subtitle: string;
  venue: string;
  timeline: string;
  achievement: string;
  certificateUrl?: string;
  paragraphs: string[];
  pillars: {
    icon: React.ReactNode;
    title: string;
    desc: string;
  }[];
  photos: EventPhoto[];
}

const EVENTS: EventData[] = [
  {
    id: 'event-01',
    eventNumber: 'EVENT 01',
    title: 'Prompt Wars: ',
    highlightWord: 'Build with AI',
    subtitle:
      'A milestone at Google’s Bengaluru Campus during my 2nd year of B.Tech CSE (Data Science), advancing prompt engineering and connecting with industry engineers.',
    venue: 'Google RMZ Infinity, Bengaluru',
    timeline: '13 Jul 2026 • 2nd Year CSE',
    achievement: 'National Finalist',
    certificateUrl: '/certificates/google-prompt-wars.pdf',
    paragraphs: [
      'During the second year of my B.Tech CSE (Data Science) degree at NIST University, attending Prompt Wars at Google’s Bengaluru campus was a defining technical milestone.',
      'Inside Google’s offices, I participated in an intensive hackathon focused on computational prompt architectures, structured reasoning chains, and real-time LLM application engineering under strict time constraints.',
      'Beyond the competition, it provided an invaluable opportunity to collaborate with mentors, software engineers, and fellow builders.',
    ],
    pillars: [
      {
        icon: <Brain className="w-4 h-4 text-[#F12D36]" />,
        title: 'AI & Prompt Design',
        desc: 'Structured few-shot chains and adversarial evaluation.',
      },
      {
        icon: <Users className="w-4 h-4 text-[#FF6500]" />,
        title: 'Industry Network',
        desc: 'Collaborated with engineers and mentors across tech.',
      },
      {
        icon: <Zap className="w-4 h-4 text-[#FF8A00]" />,
        title: 'Rapid Prototyping',
        desc: 'Ideated, built, and pitched an AI solution in one day.',
      },
    ],
    photos: [
      {
        src: '/events/google-prompt-wars/google-office-reception.jpg',
        alt: 'Ankit Kumar Sahu at Google Bengaluru Office Reception Desk',
        title: 'Google Bengaluru Campus',
        tag: 'Campus Arrival',
        caption: 'At Google Bengaluru Office (RMZ Infinity) for the Prompt Wars event.',
      },
      {
        src: '/events/google-prompt-wars/promptwars-banner.jpg',
        alt: 'Prompt Wars Banner - Build, pitch & win in one day',
        title: 'Prompt Wars Arena',
        tag: 'Event Stage',
        caption: "Official Google for Developers stage banner: 'Build, pitch & win in one day'.",
      },
      {
        src: '/events/google-prompt-wars/google-guest-pass.jpg',
        alt: 'Official Google Guest Pass issued to Ankit Kumar Sahu',
        title: 'Google Guest Badge',
        tag: 'Credential',
        caption: 'Official Google Guest Pass issued at RMZ Infinity Bengaluru.',
      },
    ],
  },
  {
    id: 'event-02',
    eventNumber: 'EVENT 02',
    title: 'Prompt to Product: ',
    highlightWord: '1st Rank Champions',
    subtitle:
      'Secured 1st Place with our team in the generative AI product competition conducted by Google Developer Groups Vizag and Ratan Tata Innovation Hub.',
    venue: 'Ratan Tata Innovation Hub (RTIH), Visakhapatnam',
    timeline: 'MSME RAMP Program',
    achievement: '1st Place / 1st Rank',
    paragraphs: [
      'Conducted by Google Developer Groups (GDG) Vizag in collaboration with the Ratan Tata Innovation Hub (RTIH), Visakhapatnam, the Prompt to Product program challenged teams to engineer and ship a functional product using Google AI tools.',
      'Working closely with teammates, we built an end-to-end working product addressing practical workflows and secured 1st Rank in the competition.',
      'Our team presented the live solution to mentors and industry evaluators at RTIH.',
    ],
    pillars: [
      {
        icon: <Trophy className="w-4 h-4 text-[#F12D36]" />,
        title: '1st Rank',
        desc: 'Ranked 1st place in the workshop product sprint.',
      },
      {
        icon: <Sparkles className="w-4 h-4 text-[#FF6500]" />,
        title: 'Google AI Tooling',
        desc: 'Built a working software product from structured prompts.',
      },
      {
        icon: <Users className="w-4 h-4 text-[#FF8A00]" />,
        title: 'Team Execution',
        desc: 'Coordinated architecture, implementation, and live demo.',
      },
    ],
    photos: [
      {
        src: '/events/gdg-vizag-prompt-to-product/team-winners-stage.jpg',
        alt: 'Team receiving 1st Rank Certificates on Stage at RTIH',
        title: '1st Rank Award Ceremony',
        tag: '1st Rank',
        caption: 'Receiving 1st Place certificates at Ratan Tata Innovation Hub, Visakhapatnam.',
      },
      {
        src: '/events/gdg-vizag-prompt-to-product/team-banner-group.jpg',
        alt: 'Team group photo at Prompt to Product Banner',
        title: 'Team Product Group',
        tag: 'Team Sprint',
        caption: 'Teammates at the Prompt to Product MSME RAMP banner at RTIH.',
      },
      {
        src: '/events/gdg-vizag-prompt-to-product/ratan-tata-mural.jpg',
        alt: 'Ankit at the Ratan Tata inspirational mural at RTIH',
        title: 'Ratan Tata Innovation Hub',
        tag: 'Innovation Hub',
        caption: 'At the Ratan Tata mural at RTIH Visakhapatnam.',
      },
      {
        src: '/events/gdg-vizag-prompt-to-product/prompt-to-product-ankit.jpg',
        alt: 'Ankit at the Prompt to Product event banner',
        title: 'Prompt to Product Sprint',
        tag: 'GDG Vizag',
        caption: 'At the official Prompt to Product event banner.',
      },
      {
        src: '/events/gdg-vizag-prompt-to-product/gdg-vizag-swag.jpg',
        alt: 'Google Developer Groups Vizag official smart bottle swag',
        title: 'GDG Vizag Recognition',
        tag: 'Event Award',
        caption: 'Official Google Developer Groups Vizag smart flask received at the event.',
      },
    ],
  },
];

function EventShowcaseCard({ event }: { event: EventData }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentPhoto = event.photos[activePhotoIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActivePhotoIndex((prev) => (prev + 1) % event.photos.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [isPaused, event.photos.length]);

  const handleNextPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => (prev + 1) % event.photos.length);
  }, [event.photos.length]);

  const handlePrevPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => (prev - 1 + event.photos.length) % event.photos.length);
  }, [event.photos.length]);

  const lightboxItems: LightboxItem[] = event.photos.map((p) => ({
    src: p.src,
    alt: p.alt,
    title: p.title,
    caption: p.caption,
  }));

  return (
    <div className="relative rounded-3xl border-[1.5px] border-[#F0DFD3] bg-[#FFF9F5] p-6 sm:p-10 shadow-[0_14px_38px_rgba(241,45,54,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#F0DFD3]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-bold text-white px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500]">
            {event.eventNumber}
          </span>
          <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-[#342923]">
            {event.title}
            <span className="text-[#F12D36]">{event.highlightWord}</span>
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#FF8A00]/60 bg-[#FFD43B] font-mono text-xs text-[#342923] font-bold">
            <Award className="w-3.5 h-3.5 text-[#F12D36]" />
            <span>{event.achievement}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#F0DFD3] font-mono text-xs text-[#74645C] font-medium">
            <Building className="w-3.5 h-3.5 text-[#FF6500]" />
            <span>{event.venue}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#F0DFD3] font-mono text-xs text-[#74645C] font-medium">
            <Calendar className="w-3.5 h-3.5 text-[#FF8A00]" />
            <span>{event.timeline}</span>
          </span>
          {event.certificateUrl && (
            <a
              href={event.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white font-mono text-xs font-bold uppercase tracking-wider shadow-xs hover:opacity-95 transition-opacity"
              data-cursor="open"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Certificate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div
          className="lg:col-span-6 relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative rounded-2xl border border-[#F0DFD3] bg-white p-2.5 overflow-hidden shadow-sm">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#FFF9F5]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhoto.src}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full cursor-pointer"
                  onClick={() => setLightboxOpen(true)}
                  data-cursor="view"
                >
                  <Image
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-cover object-center"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#342923]/80 via-transparent to-[#342923]/25" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-[#F12D36] border border-[#F0DFD3]">
                      {currentPhoto.tag}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxOpen(true);
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#342923] hover:text-[#F12D36] border border-[#F0DFD3] font-mono text-[10px] font-bold transition-colors cursor-pointer"
                      aria-label="View Fullscreen"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span className="hidden sm:inline">Expand</span>
                    </button>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 text-white">
                    <p className="font-heading text-base sm:text-lg font-bold leading-tight">
                      {currentPhoto.title}
                    </p>
                    <p className="font-sans text-xs text-white/90 mt-1 leading-snug">
                      {currentPhoto.caption}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevPhoto();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 hover:bg-white text-[#342923] hover:text-[#F12D36] border border-[#F0DFD3] transition-colors cursor-pointer shadow-sm"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextPhoto();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 hover:bg-white text-[#342923] hover:text-[#F12D36] border border-[#F0DFD3] transition-colors cursor-pointer shadow-sm"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 px-1 flex items-center gap-2">
              {event.photos.map((photo, pIdx) => {
                const isActive = pIdx === activePhotoIndex;
                return (
                  <button
                    key={photo.src}
                    onClick={() => setActivePhotoIndex(pIdx)}
                    className="relative flex-1 h-1.5 rounded-full overflow-hidden bg-[#F0DFD3] cursor-pointer"
                    aria-label={`Photo ${pIdx + 1}`}
                  >
                    {isActive && (
                      <motion.div
                        key={`prog-${event.id}-${activePhotoIndex}`}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 2.4, ease: 'linear' }}
                        className="h-full bg-gradient-to-r from-[#F12D36] to-[#FF6500]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <p className="text-sm sm:text-base text-[#342923] font-semibold leading-relaxed">
            {event.subtitle}
          </p>

          <div className="space-y-3 font-sans text-sm text-[#74645C] leading-relaxed">
            {event.paragraphs.map((p, pIdx) => (
              <p key={pIdx}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {event.pillars.map((pillar, pilIdx) => (
              <div
                key={pilIdx}
                className="p-4 rounded-2xl border border-[#F0DFD3] bg-white"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF2E8] border border-[#F0DFD3] mb-2.5">
                  {pillar.icon}
                </div>
                <h4 className="font-heading text-xs font-bold text-[#342923] uppercase tracking-wide">
                  {pillar.title}
                </h4>
                <p className="font-sans text-[11px] text-[#74645C] mt-1 leading-snug">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Lightbox
        items={lightboxItems}
        initialIndex={activePhotoIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}

/**
 * Pure-white Hackathon Highlights section with verified photos and interactive galleries.
 */
export function PromptWarsEventSection() {
  return (
    <section
      id="events"
      className="relative py-20 md:py-28 border-t border-[#F0DFD3] bg-white overflow-hidden"
    >
      <Container size="wide">
        <div className="mb-10 flex items-center justify-between border-b border-[#F0DFD3] pb-4">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#F12D36]">
            Hackathon Highlights
          </span>
          <span className="font-mono text-xs font-medium text-[#74645C]">
            Bengaluru &amp; Visakhapatnam
          </span>
        </div>

        <div className="space-y-10">
          {EVENTS.map((event) => (
            <EventShowcaseCard key={event.id} event={event} />
          ))}
        </div>
      </Container>
    </section>
  );
}
