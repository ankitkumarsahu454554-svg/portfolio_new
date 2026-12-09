'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import {
  SiPython,
  SiCplusplus,
  SiTypescript,
  SiJavascript,
  SiGo,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiReact,
  SiNextdotjs,
  SiFastapi,
  SiNodedotjs,
  SiTailwindcss,
  SiFramer,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiLinux,
  SiDocker,
  SiPostman,
  SiVercel,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import {
  Brain,
  Code2,
  Database,
  Layers,
  Wrench,
  BarChart3,
  Sparkles,
  Cpu,
  Activity,
} from 'lucide-react';

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  id: string;
  tabKey: string;
  title: string;
  badge: string;
  cardTint: string;
  accentBg: string;
  accentBorder: string;
  icon: React.ReactNode;
  colSpan: string;
  skills: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    tabKey: 'AI & ML',
    title: 'Artificial Intelligence & Machine Learning',
    badge: 'Core Intelligence',
    cardTint: 'bg-white',
    accentBg: 'bg-[#F12D36] text-white',
    accentBorder: 'border-[#F12D36]/30',
    icon: <Brain className="h-4 w-4" />,
    colSpan: 'lg:col-span-8 md:col-span-12',
    skills: [
      { name: 'PyTorch', icon: <SiPytorch className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'TensorFlow', icon: <SiTensorflow className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'Scikit-learn', icon: <SiScikitlearn className="h-4 w-4 text-[#FF8A00]" /> },
      { name: 'Neural Networks', icon: <Brain className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'Supervised Learning', icon: <Activity className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'Model Evaluation & Tuning', icon: <Sparkles className="h-4 w-4 text-[#FF8A00]" /> },
    ],
  },
  {
    id: 'languages',
    tabKey: 'Languages',
    title: 'Programming Languages',
    badge: 'Syntax & Algorithms',
    cardTint: 'bg-[#FFD43B]/35',
    accentBg: 'bg-[#FFD43B] text-[#342923]',
    accentBorder: 'border-[#FF8A00]/45',
    icon: <Code2 className="h-4 w-4" />,
    colSpan: 'lg:col-span-4 md:col-span-6',
    skills: [
      { name: 'Python', icon: <SiPython className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'C++', icon: <SiCplusplus className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'TypeScript', icon: <SiTypescript className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'JavaScript', icon: <SiJavascript className="h-4 w-4 text-[#FF8A00]" /> },
      { name: 'Go', icon: <SiGo className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'SQL', icon: <Database className="h-4 w-4 text-[#74645C]" /> },
    ],
  },
  {
    id: 'data-science',
    tabKey: 'Data Science',
    title: 'Data Science',
    badge: 'Numerical & EDA',
    cardTint: 'bg-[#FFE1D2]/75',
    accentBg: 'bg-[#FF6500] text-white',
    accentBorder: 'border-[#FF6500]/35',
    icon: <BarChart3 className="h-4 w-4" />,
    colSpan: 'lg:col-span-6 md:col-span-6',
    skills: [
      { name: 'Pandas', icon: <SiPandas className="h-4 w-4 text-[#342923]" /> },
      { name: 'NumPy', icon: <SiNumpy className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'Data Preprocessing', icon: <Layers className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'Exploratory Data Analysis (EDA)', icon: <BarChart3 className="h-4 w-4 text-[#FF8A00]" /> },
      { name: 'Statistical Modeling', icon: <Cpu className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'Matplotlib / Seaborn', icon: <BarChart3 className="h-4 w-4 text-[#FF6500]" /> },
    ],
  },
  {
    id: 'frameworks',
    tabKey: 'Frameworks',
    title: 'Frameworks & Libraries',
    badge: 'Web & APIs',
    cardTint: 'bg-white',
    accentBg: 'bg-[#FF8A00] text-white',
    accentBorder: 'border-[#FF8A00]/40',
    icon: <Layers className="h-4 w-4" />,
    colSpan: 'lg:col-span-6 md:col-span-6',
    skills: [
      { name: 'React', icon: <SiReact className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'Next.js', icon: <SiNextdotjs className="h-4 w-4 text-[#342923]" /> },
      { name: 'FastAPI', icon: <SiFastapi className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'Node.js', icon: <SiNodedotjs className="h-4 w-4 text-[#FF8A00]" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'Framer Motion', icon: <SiFramer className="h-4 w-4 text-[#F12D36]" /> },
    ],
  },
  {
    id: 'databases',
    tabKey: 'Databases',
    title: 'Databases',
    badge: 'Relational Persistence',
    cardTint: 'bg-white',
    accentBg: 'bg-[#FF7669] text-white',
    accentBorder: 'border-[#FF7669]/40',
    icon: <Database className="h-4 w-4" />,
    colSpan: 'lg:col-span-5 md:col-span-6',
    skills: [
      { name: 'PostgreSQL', icon: <SiPostgresql className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'MySQL', icon: <SiMysql className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'SQLite', icon: <SiSqlite className="h-4 w-4 text-[#FF8A00]" /> },
    ],
  },
  {
    id: 'tools',
    tabKey: 'Tools',
    title: 'Tools & Platforms',
    badge: 'Workflow & Deployment',
    cardTint: 'bg-[#FFF9F5]',
    accentBg: 'bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white',
    accentBorder: 'border-[#F0DFD3]',
    icon: <Wrench className="h-4 w-4" />,
    colSpan: 'lg:col-span-7 md:col-span-6',
    skills: [
      { name: 'Git', icon: <SiGit className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'GitHub', icon: <SiGithub className="h-4 w-4 text-[#342923]" /> },
      { name: 'Linux / Bash', icon: <SiLinux className="h-4 w-4 text-[#FF8A00]" /> },
      { name: 'Docker (Basics)', icon: <SiDocker className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'Postman', icon: <SiPostman className="h-4 w-4 text-[#FF6500]" /> },
      { name: 'VS Code', icon: <VscCode className="h-4 w-4 text-[#F12D36]" /> },
      { name: 'Vercel', icon: <SiVercel className="h-4 w-4 text-[#342923]" /> },
    ],
  },
];

const MARQUEE_ROW_1 = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'React',
  'Next.js',
  'PostgreSQL',
  'Git',
];

const MARQUEE_ROW_2 = [
  'C++',
  'TypeScript',
  'JavaScript',
  'Go',
  'SQL',
  'FastAPI',
  'Node.js',
  'Tailwind CSS',
  'MySQL',
  'Vercel',
];

const FILTER_TABS = ['All', 'Languages', 'AI & ML', 'Data Science', 'Frameworks', 'Databases', 'Tools'];

/**
 * Interactive Skills section set on soft cream (#FFF2E8) with vibrant colourful bento tiles and dual marquee.
 */
export function BentoSkills() {
  const [selectedTab, setSelectedTab] = useState('All');

  const visibleCategories =
    selectedTab === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.tabKey === selectedTab);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 md:py-32 border-t border-[#F0DFD3] bg-[#FFF2E8] overflow-hidden"
    >
      <Container size="wide">
        <SectionHeader
          index="02"
          tag="TECHNICAL STACK"
          title="Skills &"
          subtitle="Core Technologies"
          description="Practical tools and frameworks I work with across AI/ML development, data science analysis, backend APIs, and modern frontend interfaces."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = selectedTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#F12D36] to-[#FF6500] text-white shadow-[0_8px_20px_rgba(241,45,54,0.22)]'
                    : 'border border-[#F0DFD3] bg-white text-[#74645C] hover:border-[#FF6500] hover:text-[#342923]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Vibrant Bento Skills Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className={
                  selectedTab === 'All' ? cat.colSpan : 'md:col-span-12 lg:col-span-12'
                }
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 212, 59, 0.25)"
                  className={`h-full rounded-3xl p-6 sm:p-7 ${cat.cardTint} ${cat.accentBorder} hover:border-[#F12D36]`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#F0DFD3]">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${cat.accentBg} shadow-sm`}
                      >
                        {cat.icon}
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#342923]">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#FFF9F5] border border-[#F0DFD3] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F12D36]">
                      {cat.badge}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#F0DFD3] bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-[#342923] shadow-sm hover:border-[#FF6500] hover:bg-[#FFF9F5] transition-colors"
                      >
                        {skill.icon}
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      {/* Dual Bright Kinetic Marquee */}
      <div className="mt-14 space-y-3 overflow-hidden select-none">
        <div className="flex w-max animate-marquee gap-3">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
            <span
              key={`r1-${i}`}
              className="rounded-full border border-[#F0DFD3] bg-white px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#342923] shadow-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div
          className="flex w-max animate-marquee gap-3"
          style={{ animationDirection: 'reverse', animationDuration: '34s' }}
        >
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
            <span
              key={`r2-${i}`}
              className="rounded-full border border-[#FF8A00]/45 bg-[#FFD43B] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#342923] shadow-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
