'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Camera, Maximize2 } from 'lucide-react';
import { Lightbox, LightboxItem } from '@/components/ui/Lightbox';

interface ReelCard {
  id: string;
  title: string;
  category: string;
  tag: string;
  image: string;
  caption: string;
}

const REEL_ITEMS: ReelCard[] = [
  {
    id: 'reel-1',
    title: 'Rare Disease Prediction AI',
    category: 'AI / Machine Learning',
    tag: 'PyTorch & HPO',
    image: '/projects/rare-disease-prediction-ai/architecture.svg',
    caption: 'Hierarchical symptom-to-disease vector mapping using Human Phenotype Ontology embeddings.',
  },
  {
    id: 'reel-2',
    title: 'MediKiosk Clinical Intake',
    category: 'Data Science & Full-Stack',
    tag: 'FastAPI & OCR',
    image: '/projects/medikiosk-patient-case-taking/hero.svg',
    caption: 'Automated patient symptom collection, prescription OCR, and triage queue dashboard.',
  },
  {
    id: 'reel-3',
    title: 'SecureWipe Enterprise v2.0',
    category: 'Systems & Security',
    tag: 'NIST SP 800-88',
    image: '/projects/securewipe-enterprise/sanitization-engine.svg',
    caption: 'Low-level block overwrite patterns with cryptographic hash verification.',
  },
  {
    id: 'reel-4',
    title: 'Prompt Wars — Google Bengaluru',
    category: 'National Finalist',
    tag: 'Google for Developers',
    image: '/events/google-prompt-wars/google-office-reception.jpg',
    caption: 'Google RMZ Infinity campus during the Prompt Wars Build with AI competition.',
  },
  {
    id: 'reel-5',
    title: 'Prompt to Product — 1st Rank',
    category: 'GDG Vizag & RTIH',
    tag: '1st Place',
    image: '/events/gdg-vizag-prompt-to-product/team-winners-stage.jpg',
    caption: 'Team receiving 1st Place certificates at Ratan Tata Innovation Hub, Visakhapatnam.',
  },
];

export function PhotoReelStrip() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const lightboxItems: LightboxItem[] = REEL_ITEMS.map((item) => ({
    src: item.image,
    alt: item.title,
    title: item.title,
    caption: `${item.title} — ${item.caption}`,
  }));

  const handleCardClick = (index: number) => {
    setActivePhotoIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="relative py-12 overflow-hidden border-t border-white/[0.08]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-[#0D1118] text-[#38D9FF]">
            <Camera className="w-3.5 h-3.5" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F7FA] font-semibold">
            Visual Index &amp; Project Schematics
          </span>
        </div>

        <span className="font-mono text-[11px] text-[#6C7787] hidden sm:inline">
          Click any card to inspect
        </span>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-6 px-4 sm:px-6 md:px-8 lg:px-12 scrollbar-thin">
        {REEL_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            onClick={() => handleCardClick(idx)}
            className="group shrink-0 w-[280px] sm:w-[320px] rounded-2xl future-surface p-3 cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#030405] mb-3 border border-white/[0.08]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="320px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-[#030405]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0D1118] border border-[#38D9FF]/50 text-[#38D9FF] font-mono text-[10px] font-semibold uppercase tracking-wider">
                  <Maximize2 className="w-3 h-3" />
                  Inspect
                </span>
              </div>

              <div className="absolute top-2.5 left-2.5">
                <span className="px-2.5 py-0.5 rounded-full bg-[#030405]/85 border border-white/10 font-mono text-[9px] font-medium text-[#38D9FF] backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
            </div>

            <div className="flex items-start justify-between gap-2 px-1">
              <h4 className="font-heading text-sm font-semibold text-[#F5F7FA] group-hover:text-[#38D9FF] transition-colors line-clamp-1">
                {item.title}
              </h4>
              <span className="font-mono text-[10px] text-[#C7FF55] shrink-0">
                {item.tag}
              </span>
            </div>

            <p className="mt-1 px-1 text-xs text-[#9AA5B5] line-clamp-2 leading-relaxed">
              {item.caption}
            </p>
          </motion.div>
        ))}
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
