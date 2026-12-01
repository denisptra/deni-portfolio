import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { ContactFooterSection } from '@/components/ContactFooterSection';
import { getPortfolioData, getProjectBySlug } from '@/lib/strapi';

export const dynamic = 'force-dynamic';

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ project, related }, { setting }] = await Promise.all([
    getProjectBySlug(slug),
    getPortfolioData(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[var(--bg-obsidian)] text-[var(--text-light)]">
      <Navbar siteName={setting.siteName} activePath="/projects" floatingHero />
      <div className="mx-auto max-w-[1400px] px-3 pt-2 sm:px-6 sm:pt-4 lg:px-8">
        <div className="theme-hero-card rounded-[32px] px-5 pb-10 pt-20 sm:rounded-[40px] sm:px-10 sm:pt-24">
          <div className="mt-4 max-w-4xl">
            <Link
              href="/projects"
              className="theme-hero-muted inline-flex items-center gap-1.5 text-xs font-bold hover:opacity-80"
            >
              <ArrowLeft className="size-3.5" />
              <span>All Projects</span>
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[var(--accent-lime)] px-3.5 py-1 text-xs font-extrabold text-[#0B0C0A]">
                {project.category}
              </span>
              <span className="rounded-full bg-[#0B0C0A] px-3.5 py-1 font-mono text-xs font-semibold text-white ring-1 ring-white/15">
                {project.year}
              </span>
              <span className="theme-hero-muted text-xs font-semibold">
                {project.organization} · {project.role}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="theme-hero-muted mt-4 text-base leading-relaxed">{project.summary}</p>

            {/* Action Links + Tech Stack */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B0C0A] px-5 py-2.5 text-xs font-bold text-[var(--accent-lime)] ring-1 ring-white/15 transition hover:opacity-90"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="size-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-hero-btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition"
                >
                  <Github className="size-3.5" />
                  <span>Repository</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Metrics + Case Study */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {project.metrics.length > 0 && (
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="theme-card-border rounded-2xl border border-white/10 bg-[var(--bg-card)] p-5 text-center shadow-sm"
              >
                <p className="inline-block rounded-lg bg-[#0B0C0A] px-3 py-1 font-mono text-2xl font-extrabold text-[var(--accent-lime)]">
                  {m.value}
                </p>
                <p className="mt-2 text-sm font-bold text-[var(--text-light)]">{m.label}</p>
                {m.unit && <p className="theme-surface-muted font-mono text-xs text-neutral-400">{m.unit}</p>}
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="theme-card-border rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm">
            <span className="inline-block rounded-full bg-[#0B0C0A] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-[var(--accent-lime)]">
              01 · Challenge
            </span>
            <p className="theme-surface-muted mt-3 text-sm leading-relaxed text-neutral-300">{project.challenge}</p>
          </div>
          <div className="theme-card-border rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm">
            <span className="inline-block rounded-full bg-[#0B0C0A] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-[var(--accent-lime)]">
              02 · Solution
            </span>
            <p className="theme-surface-muted mt-3 text-sm leading-relaxed text-neutral-300">{project.solution}</p>
          </div>
          <div className="theme-card-border rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm">
            <span className="inline-block rounded-full bg-[#0B0C0A] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-[var(--accent-lime)]">
              03 · Impact
            </span>
            <p className="theme-surface-muted mt-3 text-sm leading-relaxed text-neutral-300">{project.impact}</p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="theme-card-border mt-8 rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm">
          <h2 className="theme-surface-muted text-sm font-bold uppercase tracking-wider text-neutral-400">
            Tech Stack &amp; Tools
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="theme-pill-surface rounded-full border border-white/15 bg-[var(--bg-obsidian)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-light)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="mt-12 border-t border-neutral-500/20 pt-10">
            <h2 className="text-xl font-extrabold text-[var(--text-light)]">More Projects</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.documentId}
                  href={`/projects/${item.slug}`}
                  className="group rounded-2xl bg-white p-5 text-[#0B0C0A] shadow-sm transition hover:-translate-y-1"
                >
                  <span className="rounded-full bg-[#0B0C0A] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-lime)]">
                    {item.category}
                  </span>
                  <h3 className="mt-2.5 text-sm font-extrabold leading-snug group-hover:underline">
                    {item.title}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-neutral-600">
                    View case study <ArrowRight className="size-3" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <ContactFooterSection setting={setting} />
    </main>
  );
}
