'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Cpu,
  Eye,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Palette,
  X,
} from 'lucide-react';
import { OrganicLimeBlob } from '@/components/Doodles';
import type { ExperienceItem, ProjectItem, SkillGroup } from '@/types';

interface ProjectsShowcaseSectionProps {
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  skills: SkillGroup[];
}

function ProjectVisualIcon({ mockupType }: { mockupType: string }) {
  switch (mockupType) {
    case 'damri-dashboard':
      return <LayoutDashboard className="size-6 text-[#0B0C0A]" />;
    case 'damri-landing':
      return <Layers className="size-6 text-[#0B0C0A]" />;
    case 'diskominfo-gov':
      return <Cpu className="size-6 text-[#0B0C0A]" />;
    case 'altindo-brand':
      return <Palette className="size-6 text-[#0B0C0A]" />;
    default:
      return <Code2 className="size-6 text-[#0B0C0A]" />;
  }
}

function ExperienceIcon({ type }: { type: ExperienceItem['type'] }) {
  if (type === 'Education') return <GraduationCap className="size-6 text-[#0B0C0A]" />;
  return <Briefcase className="size-6 text-[#0B0C0A]" />;
}

function StickyProjectCard({
  project,
  index,
  total,
  progress,
  targetScale,
  onQuickView,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  targetScale: number;
  onQuickView: (project: ProjectItem) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const rangeStart = total > 1 ? index / total : 0;
  const animatedScale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const scale = prefersReducedMotion ? 1 : animatedScale;

  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <div
      className="stack-card-sticky mb-6 last:mb-0"
      style={{ '--stack-index': index, zIndex: index + 1 } as React.CSSProperties}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="theme-project-card group rounded-[28px] border border-black/10 bg-white p-5 text-[#0B0C0A] sm:p-7"
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
          {/* Left Content */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex size-13 shrink-0 items-center justify-center">
                <OrganicLimeBlob className="size-13 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105" />
                <div className="relative z-10 flex size-9 items-center justify-center rounded-full bg-white/95 shadow-sm">
                  {project.coverImageUrl ? (
                    <img
                      src={project.coverImageUrl}
                      alt={project.title}
                      className="size-8 rounded-full object-cover"
                    />
                  ) : (
                    <ProjectVisualIcon mockupType={project.mockupType} />
                  )}
                </div>
              </div>

              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-extrabold text-neutral-400">
                  {indexLabel}
                </span>
                <span className="rounded-full bg-[#0B0C0A] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-lime)]">
                  {project.category}
                </span>
                <span className="font-mono text-xs font-medium text-neutral-500">
                  {project.year}
                </span>
              </div>
            </div>

            <Link href={`/projects/${project.slug}`} className="mt-3 block">
              <h3 className="break-words text-xl font-extrabold leading-snug text-[#0B0C0A] group-hover:underline sm:text-2xl">
                {project.title}
              </h3>
            </Link>

            <p className="mt-1 break-words text-xs font-semibold text-neutral-500">
              {project.organization} · {project.role}
            </p>

            <p className="mt-3 break-words text-xs leading-relaxed text-neutral-600 sm:text-sm">
              {project.summary}
            </p>

            {/* Capped Tech Chips + Card Actions */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-neutral-100 px-2.5 py-1 text-[11px] font-semibold text-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onQuickView(project)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3.5 py-1.5 text-xs font-bold text-neutral-800 transition hover:bg-[var(--accent-lime)]"
                >
                  <Eye className="size-3.5" />
                  <span>Quick View</span>
                </button>
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Open ${project.title}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0C0A] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-lime)] hover:text-[#0B0C0A]"
                >
                  <span>Case Study</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Compact KPI / Impact Panel */}
          <div className="min-w-0 rounded-2xl border border-neutral-200/80 bg-[#F6F7F4] p-4 lg:col-span-5">
            {project.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {project.metrics.slice(0, 3).map((m, i) => (
                  <div
                    key={i}
                    className="min-w-0 rounded-xl bg-white px-2 py-2.5 text-center shadow-2xs"
                  >
                    <p
                      title={m.value}
                      className="truncate font-mono text-xs font-extrabold tabular-nums text-[#0B0C0A] sm:text-sm"
                    >
                      {m.value}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] font-semibold text-neutral-500">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className={project.metrics.length > 0 ? 'mt-3 border-t border-neutral-200/80 pt-3' : ''}>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                Impact
              </p>
              <p className="mt-1 break-words text-xs leading-relaxed text-neutral-700">
                {project.impact}
              </p>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function StickyJourneyCard({
  exp,
  index,
  total,
  progress,
  targetScale,
}: {
  exp: ExperienceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  targetScale: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const rangeStart = total > 1 ? index / total : 0;
  const animatedScale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const scale = prefersReducedMotion ? 1 : animatedScale;

  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <div
      className="stack-card-sticky mb-6 last:mb-0"
      style={{ '--stack-index': index, zIndex: index + 1 } as React.CSSProperties}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="theme-project-card rounded-[28px] border border-black/10 bg-white p-5 text-[#0B0C0A] sm:p-7"
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          {/* Left Role & Organization */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex size-13 shrink-0 items-center justify-center">
                <OrganicLimeBlob className="size-13" />
                <div className="relative z-10 flex size-9 items-center justify-center rounded-full bg-white/95 shadow-sm">
                  <ExperienceIcon type={exp.type} />
                </div>
              </div>

              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-extrabold text-neutral-400">
                  {indexLabel}
                </span>
                <span className="rounded-full bg-[#0B0C0A] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-lime)]">
                  {exp.type}
                </span>
                {exp.isCurrent && (
                  <span className="rounded-full bg-[var(--accent-lime)] px-2.5 py-0.5 text-[11px] font-bold text-[#0B0C0A]">
                    Current
                  </span>
                )}
              </div>
            </div>

            <h3 className="mt-3 break-words text-xl font-extrabold leading-snug text-[#0B0C0A] sm:text-2xl">
              {exp.role}
            </h3>
            <p className="mt-1 break-words text-sm font-bold text-neutral-700">{exp.company}</p>
            <p className="mt-1 break-words font-mono text-xs text-neutral-500">
              {exp.periodLabel} · {exp.location}
            </p>
          </div>

          {/* Right Highlights Panel */}
          <div className="min-w-0 rounded-2xl border border-neutral-200/80 bg-[#F6F7F4] p-4 lg:col-span-7">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500">
              Key Contributions
            </p>
            <ul className="mt-2.5 space-y-2">
              {exp.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-700 sm:text-sm"
                >
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[var(--accent-lime)] ring-1 ring-black/15" />
                  <span className="min-w-0 break-words">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function StickyProjectsStack({
  projects,
  onQuickView,
}: {
  projects: ProjectItem[];
  onQuickView: (project: ProjectItem) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const visibleProjects = projects.slice(0, 6);

  return (
    <motion.div
      key="tab-projects"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      ref={containerRef}
      className="relative pb-4"
    >
      {visibleProjects.map((project, idx) => {
        const targetScale = 1 - (visibleProjects.length - 1 - idx) * 0.035;
        return (
          <StickyProjectCard
            key={project.documentId}
            project={project}
            index={idx}
            total={visibleProjects.length}
            progress={scrollYProgress}
            targetScale={targetScale}
            onQuickView={onQuickView}
          />
        );
      })}
    </motion.div>
  );
}

function StickyJourneyStack({ experiences }: { experiences: ExperienceItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <motion.div
      key="tab-journey"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      ref={containerRef}
      className="relative pb-4"
    >
      {experiences.map((exp, idx) => {
        const targetScale = 1 - (experiences.length - 1 - idx) * 0.035;
        return (
          <StickyJourneyCard
            key={exp.documentId}
            exp={exp}
            index={idx}
            total={experiences.length}
            progress={scrollYProgress}
            targetScale={targetScale}
          />
        );
      })}
    </motion.div>
  );
}

export function ProjectsShowcaseSection({
  projects,
  experiences,
  skills,
}: ProjectsShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<'projects' | 'journey' | 'skills'>('projects');
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  const tabs: Array<{ id: 'projects' | 'journey' | 'skills'; label: string }> = [
    { id: 'projects', label: `Projects (${projects.length})` },
    { id: 'journey', label: `Journey (${experiences.length})` },
    { id: 'skills', label: 'Skills' },
  ];

  return (
    <section id="projects" className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Row */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="theme-surface-text text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {activeTab === 'projects' && (
              <>
                Selected{' '}
                <span className="inline-block rounded-lg bg-[var(--accent-lime)] px-3 py-0.5 italic text-[#0B0C0A]">
                  Projects
                </span>
              </>
            )}
            {activeTab === 'journey' && (
              <>
                Work &amp;{' '}
                <span className="inline-block rounded-lg bg-[var(--accent-lime)] px-3 py-0.5 italic text-[#0B0C0A]">
                  Journey
                </span>
              </>
            )}
            {activeTab === 'skills' && (
              <>
                Tech &amp;{' '}
                <span className="inline-block rounded-lg bg-[var(--accent-lime)] px-3 py-0.5 italic text-[#0B0C0A]">
                  Skills
                </span>
              </>
            )}
          </h2>
          <p className="theme-surface-muted mt-2 text-sm text-[#9CA396]">
            {activeTab === 'projects'
              ? 'Click Quick View for an instant case-study snapshot, or open the full write-up.'
              : activeTab === 'journey'
                ? 'Work experience, internships, campus leadership, and Computer Science education.'
                : 'Engineering stack, design tools, and verified technical certifications.'}
          </p>
        </div>

        {/* Animated Sliding Tab Switcher + White Pill CTA */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="theme-card-border inline-flex rounded-full border border-white/10 bg-[var(--bg-card)] p-1 shadow-sm">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-[#0B0C0A]' : 'theme-surface-muted text-neutral-300'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="showcaseActiveTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[var(--accent-lime)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <Link
            href="/projects"
            className="theme-card-border inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-bold text-[#0B0C0A] shadow-sm transition hover:bg-[var(--accent-lime)]"
          >
            <span>ALL PROJECTS</span>
            <span className="flex size-5 items-center justify-center rounded-full bg-[var(--accent-lime)] text-[#0B0C0A]">
              <ArrowRight className="size-3" />
            </span>
          </Link>
        </div>
      </div>

      {/* Animated Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'projects' && (
          <StickyProjectsStack projects={projects} onQuickView={setPreviewProject} />
        )}

        {activeTab === 'journey' && <StickyJourneyStack experiences={experiences} />}

        {activeTab === 'skills' && (
          <motion.div
            key="tab-skills"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {skills.map((group) => (
              <motion.div
                key={group.documentId}
                whileHover={{ y: -4 }}
                className="rounded-[22px] bg-white p-5 text-[#0B0C0A] shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-[#0B0C0A] px-3 py-1 text-xs font-bold text-[var(--accent-lime)]">
                    {group.category}
                  </span>
                  <span className="font-mono text-xs font-bold text-neutral-400">
                    {group.items.length} items
                  </span>
                </div>
                <div className="space-y-3">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-neutral-100 bg-neutral-50 px-3.5 py-2.5"
                    >
                      <p className="text-sm font-bold text-[#0B0C0A]">{item.name}</p>
                      <p className="mt-0.5 text-xs text-neutral-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Quick View Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="theme-card-border theme-surface-text max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/15 bg-[var(--bg-card)] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--accent-lime)] px-3 py-0.5 text-xs font-extrabold text-[#0B0C0A]">
                      {previewProject.category}
                    </span>
                    <span className="theme-surface-muted font-mono text-xs text-neutral-400">
                      {previewProject.organization} · {previewProject.year}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-extrabold">{previewProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  aria-label="Close preview"
                  className="theme-pill-surface flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white hover:opacity-80"
                >
                  <X className="size-4" />
                </button>
              </div>

              <p className="theme-surface-muted mt-3 text-sm leading-relaxed text-neutral-300">
                {previewProject.summary}
              </p>

              {previewProject.metrics.length > 0 && (
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {previewProject.metrics.map((m, i) => (
                    <div key={i} className="rounded-2xl bg-[#0B0C0A] p-3 text-center">
                      <p className="font-mono text-base font-extrabold text-[var(--accent-lime)]">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-white">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 space-y-3 text-xs leading-relaxed text-neutral-300">
                <div className="theme-tile theme-tile-text rounded-2xl border border-white/10 bg-[#0B0C0A]/70 p-4">
                  <span className="inline-block rounded bg-[#0B0C0A] px-1.5 py-0.5 font-mono font-bold text-[var(--accent-lime)]">CHALLENGE</span>{' '}
                  {previewProject.challenge}
                </div>
                <div className="theme-tile theme-tile-text rounded-2xl border border-white/10 bg-[#0B0C0A]/70 p-4">
                  <span className="inline-block rounded bg-[#0B0C0A] px-1.5 py-0.5 font-mono font-bold text-[var(--accent-lime)]">SOLUTION</span>{' '}
                  {previewProject.solution}
                </div>
                <div className="theme-tile theme-tile-text rounded-2xl border border-white/10 bg-[#0B0C0A]/70 p-4">
                  <span className="inline-block rounded bg-[#0B0C0A] px-1.5 py-0.5 font-mono font-bold text-[var(--accent-lime)]">IMPACT</span>{' '}
                  {previewProject.impact}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-500/20 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {previewProject.techStack.map((t) => (
                    <span
                      key={t}
                      className="theme-pill-surface rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-neutral-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${previewProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-4 py-2 text-xs font-extrabold text-[#0B0C0A] hover:bg-[#a7f44a]"
                >
                  <span>Full Case Study</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
