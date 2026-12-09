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
    <main className="pt-28 pb-24 md:pt-36 md:pb-32 text-[#35261F] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF642D]/35 bg-[#FFE1C6] text-[#FF642D] font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FF642D]" />
            <span>Projects Showcase</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl tracking-[0.02em] text-[#35261F] uppercase leading-none">
            Engineering <span className="text-[#FF642D]">Projects</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#69554C] max-w-2xl leading-relaxed">
            Genuine machine learning, healthcare data science, and enterprise systems engineering projects built by Ankit Kumar Sahu.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9DCCF] pb-6 mb-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 flex items-center gap-1.5 font-mono text-xs font-bold text-[#69554C] uppercase tracking-wider">
              <Filter className="h-3.5 w-3.5 text-[#FF642D]" />
              <span>Filter:</span>
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#FF642D] to-[#FFB800] text-white font-bold shadow-sm'
                    : 'border border-[#E9DCCF] bg-white text-[#69554C] hover:text-[#35261F] hover:border-[#FF642D]'
                }`}
                data-cursor="pointer"
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs font-semibold text-[#69554C]">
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
                  <SpotlightCard enableTilt className="group rounded-3xl p-6 sm:p-8 border-[#E9DCCF]">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 border-b border-[#E9DCCF] pb-6 mb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                          <span className="px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FF642D] text-white">
                            PROJECT {project.id}
                          </span>
                          <span className="px-3 py-0.5 rounded-full text-xs font-mono font-bold border border-[#FFB800] bg-[#FFF0B3] text-[#35261F]">
                            {project.category}
                          </span>
                          {project.metrics && (
                            <span className="font-mono text-xs font-semibold text-[#1E8E5A]">
                              {project.metrics}
                            </span>
                          )}
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#35261F] group-hover:text-[#FF642D] transition-colors">
                          {project.title}
                        </h2>
                        <p className="font-sans text-sm text-[#69554C] mt-1.5 max-w-2xl">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <button
                          onClick={() => setActiveModalProject(project)}
                          className="px-5 py-2.5 rounded-full bg-[#FF642D] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#F36C55] transition-colors cursor-pointer"
                          data-cursor="view"
                        >
                          Case Study
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-full border border-[#E9DCCF] bg-[#FFF8EC] hover:border-[#FF642D] hover:bg-[#FF642D] hover:text-white text-[#35261F] transition-colors"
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
                            className="p-2.5 rounded-full border border-[#FFB800] bg-[#FFF0B3] hover:bg-[#FFB800] text-[#35261F] transition-colors"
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
                          className="lg:col-span-4 relative aspect-[16/9] rounded-2xl border border-[#E9DCCF] bg-[#FFF8EC] overflow-hidden cursor-pointer"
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
                          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF642D] block mb-1">
                            Real-World Problem
                          </span>
                          <p className="text-xs sm:text-sm text-[#69554C] leading-relaxed">
                            {project.problem}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#35261F] block mb-1">
                            Solution
                          </span>
                          <p className="text-xs sm:text-sm text-[#69554C] leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-4 bg-[#FFF8EC] border border-[#E9DCCF] rounded-2xl p-5 space-y-3">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF642D] block">
                          My Contribution
                        </span>
                        <p className="text-xs text-[#69554C] leading-relaxed">
                          {project.contribution}
                        </p>

                        <div className="pt-3 border-t border-[#E9DCCF]">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#69554C] block mb-2">
                            Technologies Used
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-0.5 rounded-lg bg-white border border-[#E9DCCF] font-mono text-[11px] font-semibold text-[#35261F]"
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
