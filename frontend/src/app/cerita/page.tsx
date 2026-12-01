import React from 'react';
import { BookOpen } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { StoriesArchiveClient } from '@/components/StoriesArchiveClient';
import { ContactFooterSection } from '@/components/ContactFooterSection';
import { getPortfolioData } from '@/lib/strapi';

export const dynamic = 'force-dynamic';

export default async function CeritaPage() {
  const { setting, stories } = await getPortfolioData();

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[var(--bg-obsidian)] text-[var(--text-light)]">
      <Navbar siteName={setting.siteName} activePath="/cerita" floatingHero />
      <div className="mx-auto max-w-[1400px] px-3 pt-2 sm:px-6 sm:pt-4 lg:px-8">
        <div className="theme-hero-card rounded-[32px] px-5 pb-10 pt-20 sm:rounded-[40px] sm:px-10 sm:pt-24">
          <div className="mt-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B0C0A] px-3.5 py-1 text-xs font-bold text-[var(--accent-lime)] ring-1 ring-white/15">
              <BookOpen className="size-3.5" />
              <span>Personal Notes · Stories</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Personal Notes &amp;{' '}
              <span className="inline-block rounded-lg bg-[var(--accent-lime)] px-3 py-0.5 italic text-[#0B0C0A]">
                Stories
              </span>
            </h1>
            <p className="theme-hero-muted mt-3 text-sm leading-relaxed">
              Not stiff SEO articles—just behind-the-scenes stories from internships, coding experiments, UI/UX thoughts, and everyday reflections.
            </p>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <StoriesArchiveClient stories={stories} />
      </section>

      <ContactFooterSection setting={setting} />
    </main>
  );
}
