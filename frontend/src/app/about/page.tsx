import React from 'react';
import Link from 'next/link';
import { Briefcase, Download, GraduationCap, MapPin } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { ContactFooterSection } from '@/components/ContactFooterSection';
import { getPortfolioData } from '@/lib/strapi';

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const { setting, experiences, skills } = await getPortfolioData();

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[var(--bg-obsidian)] text-[var(--text-light)]">
      <Navbar siteName={setting.siteName} activePath="/about" floatingHero />
      <div className="mx-auto max-w-[1400px] px-3 pt-2 sm:px-6 sm:pt-4 lg:px-8">
        <div className="theme-hero-card rounded-[32px] px-5 pb-10 pt-20 sm:rounded-[40px] sm:px-10 sm:pt-24">
          <div className="mt-4 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0B0C0A] px-3.5 py-1 text-xs font-bold text-[var(--accent-lime)] ring-1 ring-white/15">
                <MapPin className="size-3.5" />
                <span>{setting.location}</span>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {setting.ownerName}
              </h1>
              <p className="mt-2 text-base font-bold opacity-85">{setting.roleTitle}</p>
              <p className="theme-hero-muted mt-4 max-w-2xl text-sm leading-relaxed">
                {setting.aboutDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={setting.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-2.5 text-xs font-extrabold text-[#0B0C0A] transition hover:bg-[#a7f44a]"
                >
                  <Download className="size-3.5" />
                  <span>Download CV (PDF)</span>
                </a>
                <Link
                  href="/cerita"
                  className="theme-hero-btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition"
                >
                  <span>Read Stories</span>
                </Link>
              </div>
            </div>

            <div className="flex justify-center md:col-span-4">
              <div className="overflow-hidden rounded-3xl border-4 border-[var(--accent-lime)] bg-[#ECEEEB]">
                <img
                  src="/images/deni-portrait.png"
                  alt={setting.ownerName}
                  className="h-72 w-64 object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Timeline */}
      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-light)]">
          Experience &amp;{' '}
          <span className="inline-block rounded-lg bg-[var(--accent-lime)] px-3 py-0.5 italic text-[#0B0C0A]">
            Education
          </span>
        </h2>

        <div className="mt-8 space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp.documentId}
              className="theme-card-border rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[var(--accent-lime)] text-[#0B0C0A]">
                    {exp.type === 'Education' ? (
                      <GraduationCap className="size-5" />
                    ) : (
                      <Briefcase className="size-5" />
                    )}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-light)]">{exp.role}</h3>
                    <p className="inline-block rounded-full bg-[#0B0C0A] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-lime)]">
                      {exp.company}
                    </p>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <span className="theme-pill-surface inline-block rounded-full border border-white/10 bg-white/10 px-3 py-1 font-mono text-xs text-[var(--text-light)]">
                    {exp.periodLabel}
                  </span>
                  <p className="theme-surface-muted mt-1 text-xs text-neutral-400">{exp.location}</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2 border-t border-neutral-500/15 pt-4">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="theme-surface-muted flex items-start gap-2.5 text-sm text-neutral-300">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent-lime)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & Certifications */}
      <section className="mx-auto max-w-[1400px] px-4 pb-12 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-light)]">
          Skills &amp;{' '}
          <span className="inline-block rounded-lg bg-[var(--accent-lime)] px-3 py-0.5 italic text-[#0B0C0A]">
            Certifications
          </span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.documentId}
              className="theme-card-border rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm"
            >
              <span className="rounded-full bg-[var(--accent-lime)] px-3 py-1 text-xs font-extrabold text-[#0B0C0A]">
                {group.category}
              </span>
              <div className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <div key={item.name} className="theme-tile rounded-2xl border border-white/10 bg-[#0B0C0A]/70 p-3.5">
                    <p className="theme-tile-text text-sm font-bold text-white">{item.name}</p>
                    <p className="theme-surface-muted mt-0.5 text-xs text-neutral-400">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactFooterSection setting={setting} />
    </main>
  );
}
