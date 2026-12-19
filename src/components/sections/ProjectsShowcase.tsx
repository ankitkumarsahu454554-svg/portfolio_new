'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Maximize2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Lightbox, LightboxItem } from '@/components/ui/Lightbox';
import { PROJECTS, EngineeringProject } from '@/lib/constants';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';
import { ResearchPaperSubsection } from './ResearchPaperSubsection';

/**
 * Pure-white Projects showcase using alternating vibrant red-orange, warm peach, and bright yellow cards.
 */
export function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  const openProjectLightbox = (
    e: React.MouseEvent | React.KeyboardEvent,
    project: EngineeringProject
  ) => {
    e.stopPropagation();
    const gallery = project.screenshots?.length ? project.screenshots : project.images;
    if (!gallery || gallery.length === 0) return;
    const coverSrc = project.images?.[0]?.src;
    const matchedIdx = gallery.findIndex((item) => item.src === coverSrc);
    setLightboxState({
      items: gallery.map((item) => ({
        src: item.src,
        alt: item.alt,
        title: project.title,
        caption: item.caption,
      })),
      index: matchedIdx >= 0 ? matchedIdx : 0,
    });
  };

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 md:py-32 border-t border-[#F0DFD3] bg-white overflow-hidden"
    >
      <Container size="wide">
        <SectionHeader
          index="03"
          tag="FEATURED PROJECTS"
          title="Engineering Projects"
          subtitle="Applied AI & Systems"
          description="Genuine machine learning, clinical healthcare intake, and enterprise security systems with technical architecture details."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {PROJECTS.map((project, idx) => {
            const isFeaturedWide = idx === 0;
            const isPeachVariant = idx === 1;
            const coverImage = project.images?.[0];

            const cardContainerClass = isFeaturedWide
              ? 'lg:col-span-12'
              : isPeachVariant
              ? 'lg:col-span-7'
              : 'lg:col-span-5';

            const surfaceClass = isFeaturedWide
              ? 'bg-gradient-to-br from-[#F12D36] via-[#FF6500] to-[#FF8A00] text-white border-transparent shadow-[0_24px_60px_rgba(241,45,54,0.22)]'
              : isPeachVariant
              ? 'bg-[#FFE1D2]/85 text-[#342923] border-[#FF6500]/35 hover:border-[#F12D36] shadow-[0_16px_42px_rgba(255,101,0,0.09)]'
              : 'bg-gradient-to-br from-[#FFF2E8] to-[#FFD43B]/45 text-[#342923] border-[#FF8A00]/45 hover:border-[#F12D36] shadow-[0_16px_42px_rgba(255,212,59,0.16)]';

            return (
              <motion.div
                key={project.id}
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={cardContainerClass}
              >
                <article
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  data-cursor="view"
                  className={`group h-full cursor-pointer rounded-3xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 ${surfaceClass}`}
                >
                  <div
                    className={`grid grid-cols-1 ${
                      isFeaturedWide ? 'lg:grid-cols-12 gap-8 items-center' : 'gap-6'
                    }`}
                  >
                    {/* Preview Image framed in crisp pure white */}
                    {coverImage && (
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label={`Expand screenshot for ${project.title}`}
                        onClick={(e) => openProjectLightbox(e, project)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openProjectLightbox(e, project);
                          }
                        }}
                        data-cursor="view"
                        className={`${
                          isFeaturedWide ? 'lg:col-span-6' : ''
                        } group/shot relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#F0DFD3] bg-white shadow-sm cursor-zoom-in transition-all duration-300 hover:border-[#F12D36]`}
                      >
                        <Image
                          src={coverImage.src}
                          alt={coverImage.alt}
                          fill
                          quality={90}
                          sizes={
                            isFeaturedWide
                              ? '(max-width: 1024px) 100vw, 680px'
                              : '(max-width: 1024px) 100vw, 560px'
                          }
                          className="object-contain transition-transform duration-700 ease-out group-hover/shot:scale-[1.03]"
                        />
                        <span className="pointer-events-none hidden sm:inline-flex absolute right-2.5 bottom-2.5 items-center gap-1 rounded-full border border-[#F0DFD3] bg-white/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923] shadow-sm opacity-0 group-hover/shot:opacity-100 transition-opacity duration-200">
                          <Maximize2 className="h-3 w-3 text-[#F12D36]" />
                          <span>Expand</span>
                        </span>
                      </div>
                    )}

                    {/* Project Copy */}
                    <div
                      className={`${
                        isFeaturedWide ? 'lg:col-span-6' : ''
                      } flex flex-col justify-between space-y-5`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                          <span
                            className={`px-3 py-1 rounded-full font-bold tracking-[0.14em] ${
                              isFeaturedWide
                                ? 'bg-[#FFD43B] text-[#342923]'
                                : 'bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white'
                            }`}
                          >
                            PROJECT {project.id}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                              isFeaturedWide
                                ? 'bg-white/20 text-white border border-white/30'
                                : 'bg-white text-[#342923] border border-[#F0DFD3]'
                            }`}
                          >
                            {project.category}
                          </span>
                        </div>

                        <h3
                          className={`font-heading text-2xl sm:text-3xl font-bold leading-snug transition-colors ${
                            isFeaturedWide
                              ? 'text-white'
                              : 'text-[#342923] group-hover:text-[#F12D36]'
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p
                          className={`font-sans text-sm sm:text-base leading-relaxed ${
                            isFeaturedWide ? 'text-white/95' : 'text-[#74645C]'
                          }`}
                        >
                          {project.summary}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <div className="rounded-2xl border border-[#F0DFD3] bg-white p-3.5 text-[#342923]">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F12D36] block mb-1">
                              Problem
                            </span>
                            <p className="font-sans text-xs text-[#74645C] line-clamp-3 leading-relaxed">
                              {project.problem}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-[#F0DFD3] bg-[#FFF9F5] p-3.5 text-[#342923]">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF6500] block mb-1">
                              Solution
                            </span>
                            <p className="font-sans text-xs text-[#74645C] line-clamp-3 leading-relaxed">
                              {project.solution}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div
                        className={`pt-4 border-t space-y-4 ${
                          isFeaturedWide ? 'border-white/25' : 'border-[#F0DFD3]'
                        }`}
                      >
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                                isFeaturedWide
                                  ? 'bg-white/95 text-[#342923]'
                                  : 'border border-[#F0DFD3] bg-white text-[#342923]'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold transition-all ${
                              isFeaturedWide
                                ? 'rounded-full bg-white text-[#F12D36] px-4 py-2 shadow-sm group-hover:bg-[#FFD43B] group-hover:text-[#342923]'
                                : 'text-[#F12D36] group-hover:text-[#FF6500]'
                            }`}
                          >
                            <span>Inspect Case Study</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>

                          <div className="flex items-center gap-2">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FF8A00]/60 bg-[#FFD43B] text-[#342923] hover:scale-105 transition-transform"
                                aria-label={`Live demo for ${project.title}`}
                                data-cursor="open"
                              >
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                            )}

                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0DFD3] bg-white text-[#342923] hover:border-[#F12D36] hover:bg-[#F12D36] hover:text-white transition-colors"
                              aria-label={`GitHub source for ${project.title}`}
                              data-cursor="open"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {project.researchPaper && (
                    <div
                      className={`mt-6 pt-5 border-t ${
                        isFeaturedWide ? 'border-white/25' : 'border-[#F0DFD3]'
                      }`}
                    >
                      <ResearchPaperSubsection
                        title={project.researchPaper.title}
                        status={project.researchPaper.status}
                        variant={isFeaturedWide ? 'on-gradient' : 'surface'}
                        compact
                      />
                    </div>
                  )}
                </article>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0DFD3] pt-6">
          <p className="font-mono text-xs text-[#74645C]">
            Click any project card to inspect problem analysis, architecture diagrams, and repositories.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm hover:opacity-95 transition-opacity"
            data-cursor="pointer"
          >
            <span>Open Projects Page</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <Lightbox
          items={lightboxState?.items ?? []}
          initialIndex={lightboxState?.index ?? 0}
          isOpen={lightboxState !== null}
          onClose={() => setLightboxState(null)}
        />
      </Container>
    </section>
  );
}
