import React from 'react';
import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { PinnedAboutSection } from '@/components/sections/PinnedAboutSection';
import { PhotoReelStrip } from '@/components/sections/PhotoReelStrip';
import { BentoSkills } from '@/components/sections/BentoSkills';
import { ProjectsShowcase } from '@/components/sections/ProjectsShowcase';
import { PromptWarsEventSection } from '@/components/sections/PromptWarsEventSection';
import { TrajectorySection } from '@/components/sections/TrajectorySection';
import { TelemetryContact } from '@/components/sections/TelemetryContact';

export const metadata: Metadata = {
  title: 'Ankit Kumar Sahu | Computer Science & Engineering (Data Science)',
  description:
    'Portfolio of Ankit Kumar Sahu, B-Tech Computer Science & Engineering (Data Science) student at NIST University (CGPA 8.75/10). Focusing on AI, Machine Learning, and Software Development.',
  keywords: [
    'Ankit Kumar Sahu',
    'Computer Science',
    'Data Science Portfolio',
    'Machine Learning Engineer',
    'NIST University',
    'Rare Disease Prediction AI',
    'MediKiosk',
    'SecureWipe Enterprise',
    'Unified Mentor',
    'Prompt Wars Finalist',
  ],
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#030405] text-[#F5F7FA] overflow-x-hidden selection:bg-[#38D9FF] selection:text-[#030405]">
      <Hero />

      <PinnedAboutSection />

      <PhotoReelStrip />

      <BentoSkills />

      <ProjectsShowcase />

      <TrajectorySection />

      <PromptWarsEventSection />

      <TelemetryContact />
    </main>
  );
}
