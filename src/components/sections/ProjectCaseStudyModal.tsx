'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { EngineeringProject } from '@/lib/constants';

interface CaseStudyModalProps {
  project: EngineeringProject | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!project || !project.images || project.images.length <= 1) return;
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % project.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx((prev) => (prev - 1 + project.images.length) % project.images.length);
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
  }, [project, onClose]);

  if (!project) return null;

  const currentImage = project.images?.[activeImageIdx] || {
    src: `/projects/${project.slug}/hero.svg`,
    alt: project.title,
    caption: project.summary,
  };

  return (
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
          className="fixed inset-0 bg-[#030405]/92 backdrop-blur-2xl"
        />

        <motion.div
          layoutId={`project-card-${project.id}`}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#080B10] p-6 sm:p-9 shadow-2xl z-10 space-y-6"
        >
          <div className="flex items-start justify-between border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <span className="text-[#38D9FF] font-semibold">Project {project.id}</span>
                <span className="text-white/20">•</span>
                <span className="text-[#C7FF55] uppercase">{project.category}</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#F5F7FA]">
                {project.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0D1118] text-[#F5F7FA] hover:border-[#38D9FF] hover:text-[#38D9FF] transition-colors cursor-pointer"
              aria-label="Close modal"
              data-cursor="pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {project.images && project.images.length > 0 && (
            <div className="space-y-2.5">
              <div className="relative aspect-[16/9] w-full rounded-2xl border border-white/[0.08] bg-[#030405] overflow-hidden flex items-center justify-center">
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
                      sizes="(max-width: 900px) 100vw, 900px"
                      priority
                      className="object-contain p-2"
                    />
                  </motion.div>
                </AnimatePresence>

                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setActiveImageIdx((prev) => (prev - 1 + project.images.length) % project.images.length)
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080B10]/85 backdrop-blur-md text-[#F5F7FA] hover:border-[#38D9FF] hover:text-[#38D9FF] transition-colors cursor-pointer"
                      aria-label="Previous Project Asset"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setActiveImageIdx((prev) => (prev + 1) % project.images.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080B10]/85 backdrop-blur-md text-[#F5F7FA] hover:border-[#38D9FF] hover:text-[#38D9FF] transition-colors cursor-pointer"
                      aria-label="Next Project Asset"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-1 text-xs font-mono text-[#9AA5B5]">
                <span className="text-center sm:text-left">
                  {currentImage.caption}
                </span>

                {project.images.length > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIdx(idx)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === activeImageIdx ? 'w-5 bg-[#38D9FF]' : 'w-1.5 bg-white/20 hover:bg-white/40'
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
            <div className="rounded-2xl border border-white/[0.08] bg-[#0D1118] p-5 space-y-1.5">
              <span className="font-mono text-[11px] font-semibold text-[#C7FF55] tracking-[0.16em] uppercase block">
                Problem Statement
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#9AA5B5] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0D1118] p-5 space-y-1.5">
              <span className="font-mono text-[11px] font-semibold text-[#38D9FF] tracking-[0.16em] uppercase block">
                Technical Architecture &amp; Solution
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#9AA5B5] leading-relaxed">
                {project.solution}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0D1118] p-5 space-y-1.5">
              <span className="font-mono text-[11px] font-semibold text-[#F5F7FA] tracking-[0.16em] uppercase block">
                Contributions
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#9AA5B5] leading-relaxed">
                {project.contribution}
              </p>
            </div>

            {project.metrics && (
              <div className="rounded-2xl border border-[#38D9FF]/25 bg-[#38D9FF]/[0.06] p-4 font-mono text-xs text-[#38D9FF] flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block uppercase tracking-wider">Evaluation &amp; Standards</span>
                  <span className="text-[#F5F7FA] font-normal">{project.metrics}</span>
                </div>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9AA5B5] block">
                Technologies
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-white/[0.09] bg-[#0D1118] px-3 py-1 font-mono text-xs text-[#F5F7FA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D1118] px-5 py-2.5 font-mono text-xs text-[#F5F7FA] hover:border-[#38D9FF] hover:text-[#38D9FF] transition-colors"
                  data-cursor="open"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#38D9FF]/40 bg-[#38D9FF]/10 px-5 py-2.5 font-mono text-xs text-[#38D9FF] hover:bg-[#38D9FF] hover:text-[#030405] transition-colors"
                    data-cursor="open"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
