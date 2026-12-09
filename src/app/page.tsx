import React from 'react';
import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { PinnedAboutSection } from '@/components/sections/PinnedAboutSection';
import { BentoSkills } from '@/components/sections/BentoSkills';
import { ProjectsShowcase } from '@/components/sections/ProjectsShowcase';
import { TrajectorySection } from '@/components/sections/TrajectorySection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { PromptWarsEventSection } from '@/components/sections/PromptWarsEventSection';
import { TelemetryContact } from '@/components/sections/TelemetryContact';

export const metadata: Metadata = {
  title: 'Ankit Kumar Sahu | Computer Science & Engineering (Data Science)',
  description:
    'Portfolio of Ankit Kumar Sahu, B-Tech Computer Science & Engineering (Data Science) student at NIST University (CGPA 8.75/10). Specializing in AI, Machine Learning, and Software Development.',
  keywords: [
    'Ankit Kumar Sahu',
    'Computer Science',
    'Data Science Portfolio',
    'Machine Learning',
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
    <main className="relative min-h-screen text-[#35261F] overflow-x-hidden selection:bg-[#FF642D] selection:text-white">
      <Hero />

      <PinnedAboutSection />

      <BentoSkills />

      <ProjectsShowcase />

      <TrajectorySection />

      <AchievementsSection />

      <PromptWarsEventSection />

      <TelemetryContact />
    </main>
  );
}
