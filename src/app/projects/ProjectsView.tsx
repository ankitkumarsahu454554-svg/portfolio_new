'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Filter, Maximize2, Images, Radio, AlertTriangle } from 'lucide-react';
import { PROJECTS, EngineeringProject } from '@/lib/constants';
import { ProjectCaseStudyModal } from '@/components/sections/ProjectCaseStudyModal';
import { ResearchPaperSubsection } from '@/components/sections/ResearchPaperSubsection';
import { Lightbox, LightboxItem } from '@/components/ui/Lightbox';

const CATEGORIES = [
  'All Categories',
  'AI / Machine Learning',
  'Data Science',
  'Systems & Security',
  'Disaster Response & AI',
] as const;

/**
 * Dedicated Projects index page with category filtering and alternating bright colour surfaces.
 */
export function ProjectsView() {
  const [activeCategory, setActiveCategory] = useState<string>('All Categories');
  const [activeModalProject, setActiveModalProject] =
    useState<EngineeringProject | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  const openGalleryLightbox = (
    project: EngineeringProject,
    index: number,
    preferScreenshots = false
  ) => {
    const source =
      preferScreenshots && project.screenshots?.length
        ? project.screenshots
        : project.screenshots?.length
        ? project.screenshots
        : project.images;
    if (!source || source.length === 0) return;
    setLightboxState({
      items: source.map((item) => ({
        src: item.src,
        alt: item.alt,
        title: project.title,
        caption: item.caption,
      })),
      index,
    });
  };

  const filteredProjects =
    activeCategory === 'All Categories'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32 bg-white text-[#342923] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#F12D36]/30 bg-[#FFE1D2] text-[#F12D36] font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F12D36]" />
            <span>Projects Showcase</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl tracking-[0.02em] text-[#342923] uppercase leading-none">
            Engineering <span className="text-gradient-fire">Projects</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#74645C] max-w-2xl leading-relaxed">
            Genuine machine learning, healthcare data science, and enterprise systems engineering projects built by Ankit Kumar Sahu.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0DFD3] pb-6 mb-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 flex items-center gap-1.5 font-mono text-xs font-bold text-[#74645C] uppercase tracking-wider">
              <Filter className="h-3.5 w-3.5 text-[#F12D36]" />
              <span>Filter:</span>
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white font-bold shadow-sm'
                    : 'border border-[#F0DFD3] bg-[#FFF9F5] text-[#74645C] hover:text-[#342923] hover:border-[#FF6500]'
                }`}
                data-cursor="pointer"
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs font-semibold text-[#74645C]">
            Showing {filteredProjects.length} of {PROJECTS.length}
          </span>
        </div>

        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const coverImage = project.images?.[0];
              const isSahyog = project.accent === 'sahyog';
              const cardTheme = isSahyog
                ? 'relative overflow-hidden bg-gradient-to-br from-white via-[#FFF9F5] to-[#FFE1D2]/65 border-[#FF6500]/45'
                : idx % 3 === 0
                ? 'bg-[#FFF9F5] border-[#F12D36]/30'
                : idx % 3 === 1
                ? 'bg-[#FFE1D2]/60 border-[#FF6500]/35'
                : 'bg-[#FFF2E8] border-[#FF8A00]/45';

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <article
                    className={`group rounded-3xl border p-6 sm:p-8 shadow-sm transition-all duration-300 hover:border-[#F12D36] hover:-translate-y-1 ${cardTheme}`}
                  >
                    {isSahyog && (
                      <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-14 -top-14 h-64 w-64 text-[#FF6500]/15"
                        viewBox="0 0 240 240"
                        fill="none"
                      >
                        <circle cx="120" cy="120" r="36" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                        <circle cx="120" cy="120" r="70" stroke="currentColor" strokeWidth="1.2" />
                        <circle cx="120" cy="120" r="106" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
                      </svg>
                    )}

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 border-b border-[#F0DFD3] pb-6 mb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white">
                            {isSahyog && <Radio className="h-3 w-3" />}
                            <span>PROJECT {project.id}</span>
                          </span>
                          <span className="px-3 py-0.5 rounded-full text-xs font-mono font-bold border border-[#FF8A00]/60 bg-[#FFD43B] text-[#342923]">
                            {isSahyog ? 'Disaster Response & AI' : project.category}
                          </span>
                          {project.metrics && (
                            <span className="font-mono text-xs font-semibold text-[#F12D36]">
                              {project.metrics}
                            </span>
                          )}
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#342923] group-hover:text-[#F12D36] transition-colors">
                          {project.title}
                        </h2>
                        {project.subtitle && (
                          <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#FF6500]">
                            {project.subtitle}
                          </p>
                        )}
                        <p className="font-sans text-sm text-[#74645C] mt-1.5 max-w-2xl">
                          {project.summary}
                        </p>
                        {project.categories && project.categories.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {project.categories.map((cat) => (
                              <span
                                key={cat}
                                className="rounded-full border border-[#FF6500]/30 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#342923]"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        {project.detailHref ? (
                          <Link
                            href={project.detailHref}
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] hover:opacity-95 transition-opacity"
                            data-cursor="view"
                          >
                            <span>Explore Project</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        ) : (
                          <button
                            onClick={() => setActiveModalProject(project)}
                            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] hover:opacity-95 transition-opacity cursor-pointer"
                            data-cursor="view"
                          >
                            Case Study
                          </button>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              isSahyog
                                ? 'inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#FF8A00] bg-[#FFD43B] hover:bg-[#FF8A00] hover:text-white text-[#342923] font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors'
                                : 'p-2.5 rounded-full border border-[#FF8A00] bg-[#FFD43B] hover:bg-[#FF8A00] hover:text-white text-[#342923] transition-colors'
                            }
                            title="Open Live Project"
                            aria-label={`Live project for ${project.title}`}
                            data-cursor="open"
                          >
                            {isSahyog && <span>View Project</span>}
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              isSahyog
                                ? 'inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#F0DFD3] bg-white hover:border-[#F12D36] hover:bg-[#F12D36] hover:text-white text-[#342923] font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors'
                                : 'p-2.5 rounded-full border border-[#F0DFD3] bg-white hover:border-[#F12D36] hover:bg-[#F12D36] hover:text-white text-[#342923] transition-colors'
                            }
                            title="View GitHub Repository"
                            aria-label={`GitHub repository for ${project.title}`}
                            data-cursor="open"
                          >
                            <Github className="w-4 h-4" />
                            {isSahyog && <span>GitHub Repository</span>}
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {coverImage && (
                        <button
                          type="button"
                          onClick={() => {
                            const source = project.screenshots?.length
                              ? project.screenshots
                              : project.images;
                            const matched = source.findIndex(
                              (item) => item.src === coverImage.src
                            );
                            openGalleryLightbox(
                              project,
                              matched >= 0 ? matched : 0
                            );
                          }}
                          aria-label={`Enlarge screenshot for ${project.title}`}
                          className={`lg:col-span-5 group/shot relative ${
                            isSahyog ? 'aspect-[2.15/1]' : 'aspect-[16/9]'
                          } w-full rounded-2xl border border-[#F0DFD3] bg-white overflow-hidden cursor-zoom-in shadow-xs hover:border-[#F12D36] transition-colors`}
                          data-cursor="view"
                        >
                          <Image
                            src={coverImage.src}
                            alt={coverImage.alt}
                            fill
                            quality={90}
                            sizes="(max-width: 1024px) 100vw, 520px"
                            className="object-contain transition-transform duration-500 group-hover/shot:scale-[1.03]"
                          />
                          <span className="pointer-events-none hidden sm:inline-flex absolute right-2.5 bottom-2.5 items-center gap-1 rounded-full border border-[#F0DFD3] bg-white/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923] shadow-sm opacity-0 group-hover/shot:opacity-100 transition-opacity duration-200">
                            <Maximize2 className="h-3 w-3 text-[#F12D36]" />
                            <span>Expand</span>
                          </span>
                        </button>
                      )}

                      <div
                        className={`${
                          coverImage ? 'lg:col-span-7' : 'lg:col-span-12'
                        } flex flex-col gap-4`}
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="rounded-2xl bg-white border border-[#F0DFD3] p-4">
                            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#F12D36] block mb-1">
                              Real-World Problem
                            </span>
                            <p className="text-xs sm:text-sm text-[#74645C] leading-relaxed">
                              {project.problem}
                            </p>
                          </div>

                          <div className="rounded-2xl bg-white border border-[#F0DFD3] p-4">
                            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF6500] block mb-1">
                              Solution
                            </span>
                            <p className="text-xs sm:text-sm text-[#74645C] leading-relaxed">
                              {project.solution}
                            </p>
                          </div>
                        </div>

                        <div className="bg-white border border-[#F0DFD3] rounded-2xl p-4">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#74645C] block mb-2">
                            Technologies Used
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-0.5 rounded-lg bg-[#FFF9F5] border border-[#F0DFD3] font-mono text-[11px] font-semibold text-[#342923]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {project.screenshots && project.screenshots.length > 0 && (
                      <div className="mt-6 pt-6 border-t border-[#F0DFD3] space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#F12D36] to-[#FF6500] text-white">
                              <Images className="h-3.5 w-3.5" />
                            </span>
                            <h3 className="font-heading text-lg font-bold text-[#342923]">
                              Project Screenshots
                            </h3>
                          </div>
                          <span className="rounded-full border border-[#FF8A00]/50 bg-[#FFD43B]/60 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923]">
                            {String(project.screenshots.length).padStart(2, '0')} Screens
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {project.screenshots.map((shot, shotIdx) => (
                            <motion.button
                              key={shot.src}
                              type="button"
                              initial={{ opacity: 0, y: 12 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: '-40px' }}
                              transition={{
                                duration: 0.4,
                                delay: shotIdx * 0.06,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              onClick={() =>
                                openGalleryLightbox(project, shotIdx, true)
                              }
                              aria-label={`View screenshot ${shotIdx + 1}: ${shot.caption}`}
                              data-cursor="view"
                              className="group/tile flex flex-col overflow-hidden rounded-2xl border border-[#F0DFD3] bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#F12D36] hover:shadow-[0_12px_28px_rgba(241,45,54,0.12)] cursor-zoom-in"
                            >
                              <div className="relative aspect-[2/1] w-full overflow-hidden bg-white border-b border-[#F0DFD3]">
                                <Image
                                  src={shot.src}
                                  alt={shot.alt}
                                  fill
                                  quality={90}
                                  sizes="(max-width: 640px) 100vw, 400px"
                                  className="object-contain transition-transform duration-500 ease-out group-hover/tile:scale-[1.03]"
                                />
                                <span className="pointer-events-none hidden sm:inline-flex absolute right-2 bottom-2 items-center gap-1 rounded-full border border-[#F0DFD3] bg-white/95 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923] shadow-sm opacity-0 group-hover/tile:opacity-100 transition-opacity duration-200">
                                  <Maximize2 className="h-2.5 w-2.5 text-[#F12D36]" />
                                  <span>View</span>
                                </span>
                              </div>
                              <div className="flex items-start gap-2.5 p-3">
                                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FFE1D2] font-mono text-[10px] font-bold text-[#F12D36]">
                                  {shotIdx + 1}
                                </span>
                                <span className="flex-1 font-sans text-xs font-medium text-[#342923] leading-snug">
                                  {shot.caption}
                                </span>
                                <Maximize2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F12D36]/70 sm:hidden" aria-hidden="true" />
                              </div>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.prototypeNotice && (
                      <div className="relative z-10 mt-5 flex items-start gap-2.5 rounded-2xl border border-[#FF8A00]/45 bg-[#FFD43B]/35 px-4 py-3 text-xs font-sans text-[#342923] leading-relaxed">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F12D36]" />
                        <span>{project.prototypeNotice}</span>
                      </div>
                    )}

                    {project.researchPaper && (
                      <div className="mt-6 pt-6 border-t border-[#F0DFD3]">
                        <ResearchPaperSubsection
                          title={project.researchPaper.title}
                          status={project.researchPaper.status}
                          variant="surface"
                        />
                      </div>
                    )}
                  </article>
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

      <Lightbox
        items={lightboxState?.items ?? []}
        initialIndex={lightboxState?.index ?? 0}
        isOpen={lightboxState !== null}
        onClose={() => setLightboxState(null)}
      />
    </main>
  );
}
