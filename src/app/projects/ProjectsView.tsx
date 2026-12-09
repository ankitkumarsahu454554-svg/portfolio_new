'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Filter } from 'lucide-react';
import { PROJECTS, EngineeringProject } from '@/lib/constants';
import { ProjectCaseStudyModal } from '@/components/sections/ProjectCaseStudyModal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const CATEGORIES = ['All Categories', 'AI / Machine Learning', 'Data Science', 'Systems & Security'] as const;

export function ProjectsView() {
  const [activeCategory, setActiveCategory] = useState<string>('All Categories');
  const [activeModalProject, setActiveModalProject] = useState<EngineeringProject | null>(null);

  const filteredProjects =
    activeCategory === 'All Categories'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32 text-[#F5F7FA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#22D3EE]/30 bg-[#0B0F14] text-[#22D3EE] font-mono text-[11px] uppercase tracking-[0.18em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3E635]" />
            <span>Projects Archive</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-bold tracking-[-0.03em] text-[#F5F7FA]">
            Engineering <span className="text-[#22D3EE]">Projects</span>
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[#9AA4B2] max-w-2xl leading-relaxed">
            Machine learning architectures, clinical healthcare software, and cryptographic data sanitization utilities built by Ankit Kumar Sahu.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6 mb-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 flex items-center gap-1.5 font-mono text-xs text-[#9AA4B2] uppercase tracking-wider">
              <Filter className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>Filter:</span>
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#22D3EE] to-[#A3E635] text-[#05070A] font-semibold'
                    : 'border border-white/[0.08] bg-[#0B0F14] text-[#9AA4B2] hover:text-[#F5F7FA] hover:border-[#22D3EE]/40'
                }`}
                data-cursor="pointer"
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-[#9AA4B2]">
            Showing {filteredProjects.length} of {PROJECTS.length}
          </span>
        </div>

        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const coverImage = project.images?.[0];

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <SpotlightCard enableTilt className="group rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 border-b border-white/[0.08] pb-6 mb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                          <span className="px-3 py-0.5 rounded-full text-xs font-mono font-semibold border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                            {project.category}
                          </span>
                          {project.metrics && (
                            <span className="font-mono text-xs text-[#A3E635]">
                              {project.metrics}
                            </span>
                          )}
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA] group-hover:text-[#22D3EE] transition-colors">
                          {project.title}
                        </h2>
                        <p className="font-sans text-sm text-[#9AA4B2] mt-1.5 max-w-2xl">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <button
                          onClick={() => setActiveModalProject(project)}
                          className="px-5 py-2.5 rounded-full bg-[#22D3EE] text-[#05070A] font-mono text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#4de0f5] transition-colors cursor-pointer"
                          data-cursor="view"
                        >
                          Case Study
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-full border border-white/15 bg-[#05070A] hover:border-[#22D3EE] hover:text-[#22D3EE] text-[#F5F7FA] transition-colors"
                            title="View GitHub Repository"
                            aria-label={`GitHub repository for ${project.title}`}
                            data-cursor="open"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-full border border-white/15 bg-[#05070A] hover:border-[#A3E635] hover:text-[#A3E635] text-[#F5F7FA] transition-colors"
                            title="Open Live Demo"
                            aria-label={`Live demo for ${project.title}`}
                            data-cursor="open"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {coverImage && (
                        <div
                          onClick={() => setActiveModalProject(project)}
                          className="lg:col-span-4 relative aspect-[16/9] rounded-2xl border border-white/[0.08] bg-[#05070A] overflow-hidden cursor-pointer"
                          data-cursor="view"
                        >
                          <Image
                            src={coverImage.src}
                            alt={coverImage.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 400px"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                      )}

                      <div className="lg:col-span-4 space-y-4">
                        <div>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3E635] block mb-1">
                            Problem Statement
                          </span>
                          <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                            {project.problem}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#22D3EE] block mb-1">
                            Solution
                          </span>
                          <p className="text-xs sm:text-sm text-[#9AA4B2] leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-4 bg-[#05070A] border border-white/[0.08] rounded-2xl p-5 space-y-3">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F7FA] block">
                          Contributions
                        </span>
                        <p className="text-xs text-[#9AA4B2] leading-relaxed">
                          {project.contribution}
                        </p>

                        <div className="pt-3 border-t border-white/[0.08]">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7887] block mb-2">
                            Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-0.5 rounded-lg bg-[#0B0F14] border border-white/[0.08] font-mono text-[11px] text-[#F5F7FA]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <ProjectCaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </main>
  );
}
