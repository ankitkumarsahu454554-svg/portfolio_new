'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Images,
} from 'lucide-react';
import { EngineeringProject } from '@/lib/constants';
import { Lightbox, LightboxItem } from '@/components/ui/Lightbox';
import { ResearchPaperSubsection } from './ResearchPaperSubsection';

interface CaseStudyModalProps {
  project: EngineeringProject | null;
  onClose: () => void;
}

/**
 * Interactive project architecture modal styled with pure-white and warm-white bright panels.
 */
export function ProjectCaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setLightboxState(null);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxState) return;
      if (e.key === 'Escape') onClose();
      if (!project || !project.images || project.images.length <= 1) return;
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % project.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx(
          (prev) => (prev - 1 + project.images.length) % project.images.length
        );
      }
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose, lightboxState]);

  if (!project) return null;

  const currentImage = project.images?.[activeImageIdx] || {
    src: `/projects/${project.slug}/hero.svg`,
    alt: project.title,
    caption: project.summary,
  };

  return (
    <>
      <AnimatePresence>
        <div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 md:p-8"
        >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#342923]/35 backdrop-blur-xl"
        />

        <motion.div
          layoutId={`project-card-${project.id}`}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-[#FF6500]/35 bg-[#FFF9F5] p-6 sm:p-9 shadow-[0_28px_72px_rgba(241,45,54,0.2)] z-10 space-y-6"
        >
          <div className="flex items-start justify-between border-b border-[#F0DFD3] pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <span className="rounded-full bg-[#F12D36] px-2.5 py-0.5 text-white font-bold">
                  Project {project.id}
                </span>
                <span className="text-[#FF6500] font-bold uppercase">
                  {project.category}
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#342923]">
                {project.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0DFD3] bg-white text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer"
              aria-label="Close modal"
              data-cursor="pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {project.images && project.images.length > 0 && (
            <div className="space-y-2.5">
              <div
                role="button"
                tabIndex={0}
                aria-label={`Enlarge ${currentImage.alt}`}
                onClick={() =>
                  setLightboxState({
                    items: project.images.map((item) => ({
                      src: item.src,
                      alt: item.alt,
                      title: project.title,
                      caption: item.caption,
                    })),
                    index: activeImageIdx,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxState({
                      items: project.images.map((item) => ({
                        src: item.src,
                        alt: item.alt,
                        title: project.title,
                        caption: item.caption,
                      })),
                      index: activeImageIdx,
                    });
                  }
                }}
                data-cursor="view"
                className="group/hero relative aspect-[16/9] w-full rounded-2xl border border-[#F0DFD3] bg-white overflow-hidden flex items-center justify-center cursor-zoom-in hover:border-[#F12D36] transition-colors"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImageIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={currentImage.src}
                      alt={currentImage.alt}
                      fill
                      quality={90}
                      sizes="(max-width: 900px) 100vw, 900px"
                      priority
                      className="object-contain p-1 sm:p-2 transition-transform duration-500 group-hover/hero:scale-[1.015]"
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="pointer-events-none hidden sm:inline-flex absolute right-3 top-3 items-center gap-1 rounded-full border border-[#F0DFD3] bg-white/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#342923] shadow-sm opacity-0 group-hover/hero:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="h-3 w-3 text-[#F12D36]" />
                  <span>Expand</span>
                </span>

                {project.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIdx(
                          (prev) =>
                            (prev - 1 + project.images.length) %
                            project.images.length
                        );
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#F0DFD3] bg-white/95 text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer shadow-sm"
                      aria-label="Previous Project Asset"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIdx(
                          (prev) => (prev + 1) % project.images.length
                        );
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#F0DFD3] bg-white/95 text-[#342923] hover:border-[#F12D36] hover:text-[#F12D36] transition-colors cursor-pointer shadow-sm"
                      aria-label="Next Project Asset"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-1 text-xs font-mono text-[#74645C]">
                <span className="text-center sm:text-left">
                  {currentImage.caption}
                </span>

                {project.images.length > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIdx(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeImageIdx
                            ? 'w-5 bg-[#F12D36]'
                            : 'w-2 bg-[#F0DFD3] hover:bg-[#FF6500]'
                        }`}
                        aria-label={`Show image ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="rounded-2xl border border-[#F0DFD3] bg-white p-5 space-y-1.5">
              <span className="font-mono text-[11px] font-bold text-[#F12D36] tracking-[0.16em] uppercase block">
                Problem Statement
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#74645C] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-[#F0DFD3] bg-white p-5 space-y-1.5">
              <span className="font-mono text-[11px] font-bold text-[#FF6500] tracking-[0.16em] uppercase block">
                Technical Architecture &amp; Solution
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#74645C] leading-relaxed">
                {project.solution}
              </p>
            </div>

            {project.metrics && (
              <div className="rounded-2xl border border-[#FF8A00]/50 bg-[#FFD43B]/65 p-4 font-mono text-xs text-[#342923] flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 flex-shrink-0 text-[#F12D36] mt-0.5" />
                <div>
                  <span className="font-bold block uppercase tracking-wider">
                    Evaluation &amp; Standards
                  </span>
                  <span className="font-normal">{project.metrics}</span>
                </div>
              </div>
            )}

            {project.screenshots && project.screenshots.length > 0 && (
              <div className="rounded-2xl border border-[#F0DFD3] bg-white p-5 space-y-4">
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
                    Click to Expand
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.screenshots.map((shot, shotIdx) => (
                    <motion.button
                      key={shot.src}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: shotIdx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={() =>
                        setLightboxState({
                          items: project.screenshots!.map((item) => ({
                            src: item.src,
                            alt: item.alt,
                            title: project.title,
                            caption: item.caption,
                          })),
                          index: shotIdx,
                        })
                      }
                      aria-label={`Open screenshot ${shotIdx + 1}: ${shot.caption}`}
                      data-cursor="view"
                      className="group/tile flex flex-col overflow-hidden rounded-2xl border border-[#F0DFD3] bg-[#FFF9F5] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#F12D36] hover:shadow-[0_12px_28px_rgba(241,45,54,0.12)] cursor-zoom-in"
                    >
                      <div className="relative aspect-[2/1] w-full overflow-hidden bg-white border-b border-[#F0DFD3]">
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          fill
                          quality={90}
                          sizes="(max-width: 640px) 100vw, 320px"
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

            {project.researchPaper && (
              <ResearchPaperSubsection
                title={project.researchPaper.title}
                status={project.researchPaper.status}
                variant="surface"
                animateOnMount
              />
            )}

            <div className="space-y-2 pt-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#74645C] block">
                Technologies Utilized
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#F0DFD3] bg-white px-3 py-1 font-mono text-xs font-semibold text-[#342923]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F0DFD3] flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F12D36] to-[#FF6500] px-5 py-2.5 font-mono text-xs font-bold text-white uppercase tracking-[0.12em] hover:opacity-95 transition-opacity shadow-sm"
              data-cursor="open"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repository</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FF8A00]/60 bg-[#FFD43B] px-5 py-2.5 font-mono text-xs font-bold text-[#342923] uppercase tracking-[0.12em] hover:bg-[#FF8A00] hover:text-white transition-colors"
                data-cursor="open"
              >
                <span>Open Live Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
      </AnimatePresence>

      <Lightbox
        items={lightboxState?.items ?? []}
        initialIndex={lightboxState?.index ?? 0}
        isOpen={lightboxState !== null}
        onClose={() => setLightboxState(null)}
      />
    </>
  );
}
