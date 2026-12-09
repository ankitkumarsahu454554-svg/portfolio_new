'use client';

import React from 'react';
import { TrajectorySection } from '@/components/sections/TrajectorySection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { PromptWarsEventSection } from '@/components/sections/PromptWarsEventSection';

export function ExperienceView() {
  return (
    <main className="pt-20 pb-20 text-[#F5F7FA] min-h-screen">
      <TrajectorySection />
      <AchievementsSection />
      <PromptWarsEventSection />
    </main>
  );
}
