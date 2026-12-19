'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  ExternalLink,
  Maximize2,
  Languages,
  Mic,
  MapPin,
  WifiOff,
  Smartphone,
  ShieldAlert,
  Radio,
  Code2,
  Cpu,
  Server,
  HardDriveDownload,
  FileText,
} from 'lucide-react';
import { Lightbox } from '@/components/ui/Lightbox';

const LIVE_URL = 'https://sahyog-vizag.vercel.app/';
const GITHUB_URL = 'https://github.com/ankitkumarsahu454554-svg/Sahyog_vizag';
const SCREENSHOT = {
  src: '/images/projects/sahyog-ai/sahyog-vizag-portal.jpg',
  alt: 'SahyogAI Vizag bilingual disaster response and emergency coordination interface',
  title: 'SahyogAI — Visakhapatnam Hub',
  caption:
    'Main SahyogAI Vizag portal showing the emergency speed-dial strip, Telugu/English toggle, One-Tap Voice SOS, emergency form, and GPS hospital lookup.',
};

const CAPABILITIES = [
  {
    number: '01',
    title: 'Bilingual Emergency Intake',
    icon: Languages,
    accent: 'bg-[#FFF9F5] border-[#F12D36]/25',
    badgeClass: 'bg-[#F12D36] text-white',
    items: [
      'Telugu (తెలుగు) and English interface with instant 1-tap language switching.',
      'Structured emergency SOS reporting form for citizens during cyclones, storm surges, flooding, and medical emergencies.',
      'Quick distress preset chips to reduce typing friction under stress.',
    ],
  },
  {
    number: '02',
    title: 'AI-Assisted Voice Triage',
    icon: Mic,
    accent: 'bg-[#FFE1D2]/55 border-[#FF6500]/30',
    badgeClass: 'bg-[#FF6500] text-white',
    items: [
      'Microphone recording with live Web Audio API (AnalyserNode) waveform visualization and Web Speech API bilingual speech-to-text (te-IN and en-IN).',
      'Backend /api/incidents/voice-triage route wired for Hugging Face Whisper ASR (openai/whisper-large-v3-turbo) when an API token is configured.',
      'Server-side Gemini API triage with deterministic rule-based fallback for English, Telugu, and phonetic Telugu reports.',
      'Extracts emergency category, urgency level (Critical, High, Medium, Low), responder requirements, and contextual safety guidance.',
    ],
  },
  {
    number: '03',
    title: 'GPS-Based Hospital Discovery',
    icon: MapPin,
    accent: 'bg-[#FFF2E8] border-[#FF8A00]/35',
    badgeClass: 'bg-[#FFD43B] text-[#342923]',
    items: [
      'Uses HTML5 browser geolocation with Haversine distance calculation to rank 10 Visakhapatnam emergency hospitals by proximity.',
      'Plots emergency pins, user location, and hazard context on an interactive Leaflet map.',
      'Provides direct casualty phone-call links (tel:) and Google Maps navigation links from each hospital entry.',
    ],
  },
  {
    number: '04',
    title: 'Offline-First Emergency Support',
    icon: WifiOff,
    accent: 'bg-[#FFF9F5] border-[#FF6500]/30',
    badgeClass: 'bg-[#F12D36] text-white',
    items: [
      'Installable Progressive Web App (manifest.json) with Service Worker (sw.js) app-shell and API GET caching.',
      'Zero-dependency IndexedDB engine (sahyog_offline_db) with cached_state and emergency_outbox stores for queuing offline SOS reports.',
      'Generates an offline SMS emergency fallback (sms:) containing coordinates and situation details for basic GSM connectivity.',
      'Bundles offline disaster survival and first-aid guidance for cyclones, floods, bleeding control, CPR, and snakebites.',
    ],
  },
  {
    number: '05',
    title: 'Mobile-First Emergency Interface',
    icon: Smartphone,
    accent: 'bg-[#FFD43B]/25 border-[#FF8A00]/45',
    badgeClass: 'bg-[#FF6500] text-white',
    items: [
      'Accessible emergency actions designed for mobile screens with large touch targets.',
      'Direct access to Emergency SOS reporting, Nearby Medical assistance, interactive Map view, SOS ticket tracking, and offline Survival Guide.',
      'Includes speed-dial reference strip for national and regional emergency numbers.',
    ],
  },
] as const;

const TECH_GROUPS = [
  {
    label: 'Frontend & Geospatial',
    icon: Code2,
    items: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Leaflet', 'Chart.js'],
  },
  {
    label: 'Backend & Persistence',
    icon: Server,
    items: ['Node.js', 'Express.js', 'MongoDB / Mongoose', 'Python (WSGI static server)'],
  },
  {
    label: 'AI & Speech Processing',
    icon: Cpu,
    items: ['Gemini API', 'Hugging Face Whisper', 'Web Audio API', 'Web Speech API'],
  },
  {
    label: 'Offline & PWA Resilience',
    icon: HardDriveDownload,
    items: ['Progressive Web App', 'Service Workers', 'IndexedDB', 'SMS Fallback'],
  },
] as const;

export function SahyogAIDetailView() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-[#342923] pt-28 pb-24 md:pt-36 md:pb-32 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#F0DFD3] bg-[#FFF9F5] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>
        </motion.div>

        {/* Hero Header */}
        <section className="relative overflow-hidden rounded-3xl border border-[#FF6500]/40 bg-gradient-to-br from-white via-[#FFF2E8] to-[#FFE1D2]/70 p-6 sm:p-10 shadow-[0_20px_54px_rgba(255,101,0,0.12)]">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 text-[#FF6500]/15"
            viewBox="0 0 240 240"
            fill="none"
          >
            <circle cx="120" cy="120" r="36" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="120" cy="120" r="70" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="120" cy="120" r="106" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
            <line x1="120" y1="8" x2="120" y2="232" stroke="currentColor" strokeWidth="0.9" />
            <line x1="8" y1="120" x2="232" y2="120" stroke="currentColor" strokeWidth="0.9" />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] px-3 py-1 font-mono text-xs font-bold tracking-[0.12em] text-white">
                <Radio className="h-3 w-3" />
                <span>PROJECT 04</span>
              </span>
              {[
                'Artificial Intelligence',
                'Disaster Management',
                'Emergency Response',
                'Full-Stack Development',
              ].map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-[#FF8A00]/45 bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923]"
                >
                  {cat}
                </span>
              ))}
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-5xl sm:text-7xl tracking-[0.02em] text-[#342923] uppercase leading-none">
                Sahyog<span className="text-gradient-fire">AI</span>
              </h1>
              <p className="font-heading text-lg sm:text-2xl font-bold text-[#FF6500]">
                AI-Assisted Disaster Response &amp; Emergency Coordination
              </p>
            </div>

            <p className="max-w-3xl font-sans text-sm sm:text-base text-[#74645C] leading-relaxed">
              An emergency response and relief coordination platform designed for
              Visakhapatnam (Vizag), Andhra Pradesh — integrating bilingual emergency
              reporting, AI-assisted voice triage, nearby hospital discovery, and
              offline-first emergency assistance.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm hover:opacity-95 transition-opacity"
                data-cursor="open"
              >
                <span>View Project</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F0DFD3] bg-white px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#342923] hover:border-[#F12D36] hover:bg-[#F12D36] hover:text-white transition-colors"
                data-cursor="open"
              >
                <Github className="h-4 w-4" />
                <span>GitHub Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </section>

        {/* Main Actual Interface Screenshot */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open SahyogAI interface screenshot in full view"
            data-cursor="view"
            className="group relative block w-full overflow-hidden rounded-3xl border border-[#F0DFD3] bg-white shadow-[0_18px_48px_rgba(241,45,54,0.1)] hover:border-[#F12D36] transition-colors cursor-zoom-in"
          >
            <div className="relative aspect-[1916/847] w-full bg-white">
              <Image
                src={SCREENSHOT.src}
                alt={SCREENSHOT.alt}
                fill
                quality={90}
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.012]"
              />
            </div>
            <span className="pointer-events-none hidden sm:inline-flex absolute right-4 bottom-4 items-center gap-1.5 rounded-full border border-[#F0DFD3] bg-white/95 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="h-3.5 w-3.5 text-[#F12D36]" />
              <span>Expand Screenshot</span>
            </span>
          </button>

          <div className="flex items-start justify-between gap-3 px-1">
            <p className="font-mono text-xs text-[#74645C] leading-relaxed">
              {SCREENSHOT.caption}
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="sm:hidden inline-flex shrink-0 items-center gap-1 rounded-full border border-[#F0DFD3] bg-[#FFF9F5] px-2.5 py-1 font-mono text-[10px] font-bold text-[#F12D36]"
              aria-label="Expand screenshot"
            >
              <Maximize2 className="h-3 w-3" />
              <span>View</span>
            </button>
          </div>
        </motion.section>

        {/* Prototype & Safety Notice */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border-2 border-[#FF8A00]/55 bg-[#FFD43B]/30 p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-4"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F12D36] text-white">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F12D36]">
              Prototype &amp; Safety Notice
            </h2>
            <p className="font-sans text-sm text-[#342923] leading-relaxed">
              SahyogAI is an independent disaster-response prototype built for
              Visakhapatnam emergency scenarios. It is{' '}
              <strong>not officially endorsed, adopted, or deployed</strong> by
              APSDMA, GVMC, NDRF, the Indian Navy, or any government authority. It
              does <strong>not</strong> replace official emergency services and does
              not guarantee emergency response times, hospital availability, or alert
              delivery. In any immediate life-threatening emergency in India, always
              dial <strong>112</strong> or <strong>108</strong>.
            </p>
          </div>
        </motion.section>

        {/* Project Overview */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-[#F0DFD3] bg-[#FFF9F5] p-6 sm:p-8 space-y-4"
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6500] block">
            Project Overview
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#342923]">
            Built for Disaster-Response Scenarios in Visakhapatnam
          </h2>
          <div className="space-y-3 font-sans text-sm sm:text-base text-[#74645C] leading-relaxed">
            <p>
              Coastal cities such as Visakhapatnam (Vizag), Andhra Pradesh experience
              cyclones, storm surges, intense flooding, and localized infrastructure
              disruptions where emergency intake must remain understandable in both
              Telugu and English even when network quality degrades.
            </p>
            <p>
              SahyogAI combines a static Progressive Web App frontend
              (<code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#342923] border border-[#F0DFD3]">public/</code> &amp;{' '}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#342923] border border-[#F0DFD3]">client/public/</code>)
              with a Node.js/Express REST backend (<code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#342923] border border-[#F0DFD3]">server/src/app.js</code>)
              and MongoDB/Mongoose data models. When external AI keys or network
              connectivity are unavailable, the triage pipeline falls back to local
              rule-based classification and IndexedDB offline queuing.
            </p>
          </div>
        </motion.section>

        {/* Key Capabilities */}
        <section className="space-y-6">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F12D36] block mb-1.5">
              Verified Implementation
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#342923]">
              Key Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.article
                  key={cap.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`rounded-3xl border p-6 space-y-4 ${cap.accent} ${
                    idx === 4 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl ${cap.badgeClass}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-heading text-xl font-bold text-[#342923]">
                        {cap.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#74645C]">
                      {cap.number}
                    </span>
                  </div>

                  <ul className="space-y-2 font-sans text-sm text-[#342923]/85 leading-relaxed">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6500]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Verified Technology Stack */}
        <section className="space-y-6">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6500] block mb-1.5">
              Source-Verified Stack
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#342923]">
              Technology Stack
            </h2>
            <p className="mt-2 font-sans text-sm text-[#74645C] max-w-3xl">
              Verified directly against the SahyogAI GitHub repository source code
              and manifests. Note: <code className="font-mono text-xs text-[#342923]">main.py</code>{' '}
              implements a Python WSGI static file server (FastAPI is not used in
              the codebase, so it is omitted here).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TECH_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.label}
                  className="rounded-3xl border border-[#F0DFD3] bg-[#FFF9F5] p-6 space-y-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white border border-[#F0DFD3] text-[#F12D36]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#342923]">
                      {group.label}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#F0DFD3] bg-white px-3 py-1 font-mono text-xs font-semibold text-[#342923]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contribution Placeholder */}
        <section className="rounded-3xl border border-dashed border-[#FF6500]/55 bg-[#FFF2E8]/60 p-6 sm:p-7 flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#F0DFD3] text-[#FF6500]">
            <FileText className="h-5 w-5" />
          </span>
          <div className="space-y-1.5">
            <h2 className="font-heading text-lg font-bold text-[#342923]">
              Individual Contribution{' '}
              <span className="ml-2 rounded-full bg-[#FFD43B] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923]">
                To Be Added
              </span>
            </h2>
            <p className="font-sans text-sm text-[#74645C] leading-relaxed">
              Detailed per-module ownership is not broken down in the repository
              README. Add your exact individual responsibilities here (for example:
              UI/UX, bilingual intake, Express triage API, Leaflet hospital mapping,
              or offline IndexedDB sync).
            </p>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F0DFD3] pt-8">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>View Project</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#F0DFD3] bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#342923] hover:border-[#F12D36] hover:bg-[#F12D36] hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repository</span>
            </a>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#F12D36] hover:text-[#FF6500] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Projects</span>
          </Link>
        </section>
      </div>

      <Lightbox
        items={[SCREENSHOT]}
        initialIndex={0}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </main>
  );
}
