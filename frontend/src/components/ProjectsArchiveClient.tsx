'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Code2, Cpu, Layers, LayoutDashboard, Palette } from 'lucide-react';
import { OrganicLimeBlob } from '@/components/Doodles';
import type { ProjectCategory, ProjectItem } from '@/types';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Dashboard',
  'Web App',
  'UI/UX & Brand',
];

function ProjectIcon({ mockupType }: { mockupType: string }) {
  switch (mockupType) {
    case 'damri-dashboard':
      return <LayoutDashboard className="size-7 text-[#0B0C0A]" />;
    case 'damri-landing':
      return <Layers className="size-7 text-[#0B0C0A]" />;
    case 'diskominfo-gov':
      return <Cpu className="size-7 text-[#0B0C0A]" />;
    case 'altindo-brand':
      return <Palette className="size-7 text-[#0B0C0A]" />;
    default:
      return <Code2 className="size-7 text-[#0B0C0A]" />;
  }
}

export function ProjectsArchiveClient({ projects }: { projects: ProjectItem[] }) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');

  const filtered = useMemo(() => {
    if (category === 'All') return projects;
    return projects.filter((p) => p.category === category);
  }, [projects, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? 'bg-[var(--accent-lime)] text-[#0B0C0A]'
                : 'theme-pill-surface border border-white/10 bg-[var(--bg-card)] text-neutral-300 hover:border-white/25'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Link
            key={project.documentId}
            href={`/projects/${project.slug}`}
            className="group flex flex-col justify-between rounded-[22px] bg-white p-6 text-[#0B0C0A] shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div>
              <div className="flex items-start gap-4">
                <div className="relative flex size-16 shrink-0 items-center justify-center">
                  <OrganicLimeBlob className="size-16 transition-transform duration-300 group-hover:rotate-12" />
                  <div className="relative z-10 flex size-11 items-center justify-center rounded-full bg-white/90 shadow-sm">
                    <ProjectIcon mockupType={project.mockupType} />
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#0B0C0A] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-lime)]">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-neutral-500">{project.year}</span>
                  </div>
                  <h2 className="mt-1.5 text-base font-extrabold leading-snug group-hover:underline">
                    {project.title}
                  </h2>
                  <p className="text-xs font-medium text-neutral-500">{project.organization}</p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-neutral-600">{project.summary}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#0B0C0A] text-white transition group-hover:bg-[var(--accent-lime)] group-hover:text-[#0B0C0A]">
                <ArrowRight className="size-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
