import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import {
  BurstStroke,
  CurlyLoopArrow,
  IdeaLightbulbDoodle,
  LimeSparkle,
  LimeSunburst,
} from '@/components/Doodles';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { ProjectsShowcaseSection } from '@/components/ProjectsShowcaseSection';
import { StoriesCarouselSection } from '@/components/StoriesCarouselSection';
import { ContactFooterSection } from '@/components/ContactFooterSection';
import { ScrollTickerRibbon } from '@/components/ScrollTickerRibbon';
import { ThreeScrollStage } from '@/components/ThreeScrollScene';
import {
  CountUpMetric,
  InteractiveHeroAvatar,
  ScrollReveal,
  SpinningSunburst,
  SpotlightCard,
} from '@/components/MotionPrimitives';
import { getPortfolioData } from '@/lib/strapi';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { setting, stories, projects, experiences, services, skills } =
    await getPortfolioData();
  const tickerItems = [
    'UI/UX Design',
    'Next.js & React',
    'Strapi 5 CMS',
    'Operations Dashboards',
    'Personal Notes',
    'Brand Systems',
  ];

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg-obsidian)] text-[var(--text-light)]">
      {/* Ambient Background-Only Three.js 3D Scene driven by scroll */}
      <ThreeScrollStage />

      {/* Sticky Floating Pill Navbar with Dark/Light Mode Toggle */}
      <Navbar siteName={setting.siteName} activePath="/" floatingHero />

      {/* =========================================================
          1. HERO CONTAINER (Dark Obsidian in Dark Mode, Crisp White in Light Mode)
          ========================================================= */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-3 pt-2 sm:px-6 sm:pt-4 lg:px-8">
        <section className="theme-hero-card relative overflow-hidden rounded-[32px] px-5 pb-10 pt-20 shadow-2xl sm:rounded-[40px] sm:px-10 sm:pb-12 sm:pt-24">
          {/* Big Centered Hero Headline */}
          <div className="relative mx-auto mt-4 max-w-4xl text-center sm:mt-6">
            <SpinningSunburst className="absolute -left-1 -top-6 size-7 sm:-left-10 sm:top-0 sm:size-12">
              <LimeSunburst className="size-full" />
            </SpinningSunburst>
            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[60px]">
              {setting.headlineTop}
              <br />
              {setting.headlineBottom}
            </h1>
            <BurstStroke className="pointer-events-none absolute -bottom-1 right-2 size-7 sm:right-4 sm:size-9" />
          </div>

          {/* 3-Column Lower Hero Composition */}
          <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-4">
            {/* Left Bio + Clean Action Pills */}
            <div className="relative order-2 flex flex-col items-start md:order-1 md:col-span-4">
              <BurstStroke className="mb-2 size-6 -rotate-45 opacity-80" />
              <p className="theme-hero-muted text-sm leading-relaxed">
                {setting.shortBio}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={setting.cvUrl}
                  download
                  className="theme-hero-btn-outline inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition"
                >
                  <span>Download CV</span>
                </a>
                <Link
                  href="/cerita"
                  className="theme-hero-btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition"
                >
                  <span>Read Stories</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Center Mouse-Reactive Cutout Portrait + Dual Pill CTAs */}
            <div className="relative order-1 flex flex-col items-center justify-end md:order-2 md:col-span-4">
              <InteractiveHeroAvatar src="/images/deni-3d-cutout.png" alt={setting.ownerName}>
                <CurlyLoopArrow className="pointer-events-none absolute -left-8 bottom-10 hidden h-16 w-16 sm:block" />

                <div className="theme-hero-pill-dock absolute -bottom-3 z-20 flex items-center gap-2 rounded-full p-1.5 shadow-lg backdrop-blur-md">
                  <Link
                    href="#projects"
                    className="rounded-full bg-[var(--accent-lime)] px-4 py-2 text-xs font-extrabold text-[#0B0C0A] transition hover:scale-105"
                  >
                    Explore Work
                  </Link>
                  <Link
                    href="#contact"
                    className="theme-hero-talk-btn rounded-full px-4 py-2 text-xs font-bold transition hover:scale-105"
                  >
                    Let&apos;s Talk
                  </Link>
                </div>
              </InteractiveHeroAvatar>
            </div>

            {/* Right 5 Stars + Years Experience */}
            <div className="order-3 flex flex-col items-start md:col-span-4 md:items-end md:text-right">
              <div className="flex items-center gap-1" aria-label="5 out of 5 rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-[var(--accent-lime)] text-[var(--accent-lime)]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
                {setting.yearsExp}
              </p>
              <p className="theme-hero-muted text-xs font-semibold">
                Software &amp; UI/UX · {setting.location}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          2. STATS BAR
          ========================================================= */}
      <ScrollReveal className="relative z-10 mx-auto max-w-[1400px] px-4 pt-8 sm:px-6 lg:px-8">
        <div className="theme-card-border theme-divide grid grid-cols-2 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[var(--bg-card)]/90 shadow-sm backdrop-blur-sm sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-5 text-center">
            <p className="theme-surface-text font-mono text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
              <CountUpMetric target={projects.length} suffix="+" />
            </p>
            <p className="theme-surface-muted mt-1 text-xs text-[#9CA396]">Shipped Projects</p>
          </div>
          <div className="px-6 py-5 text-center">
            <p className="theme-surface-text font-mono text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
              <CountUpMetric target={3} prefix="~" />
            </p>
            <p className="theme-surface-muted mt-1 text-xs text-[#9CA396]">Years in Dev &amp; Design</p>
          </div>
          <div className="px-6 py-5 text-center">
            <p className="theme-surface-text font-mono text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
              <CountUpMetric target={stories.length} />
            </p>
            <p className="theme-surface-muted mt-1 text-xs text-[#9CA396]">Stories Published</p>
          </div>
          <div className="px-6 py-5 text-center">
            <p className="theme-surface-text font-mono text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
              <CountUpMetric target={3} />
            </p>
            <p className="theme-surface-muted mt-1 text-xs text-[#9CA396]">Certifications</p>
          </div>
        </div>
      </ScrollReveal>

      {/* =========================================================
          3. ABOUT BENTO (Clean 2-Column Layout, Zero 3D Inside Section)
          ========================================================= */}
      <ScrollReveal className="relative z-10 mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8">
        <section id="about">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="theme-surface-text max-w-lg text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {setting.aboutHeading}
            </h2>
            <p className="theme-surface-muted max-w-lg text-sm leading-relaxed text-[#9CA396]">
              {setting.aboutDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-stretch">
            {/* Left Bento Card: Clean Stack + Focus Areas + Pipeline (No 3D widget inside) */}
            <SpotlightCard className="theme-card-border flex flex-col justify-between gap-4 rounded-[26px] border border-white/10 bg-[var(--bg-card)]/95 p-5 shadow-sm backdrop-blur-sm md:col-span-7">
              <LimeSparkle className="absolute left-3 top-3 z-20 size-5" />

              {/* Top Row: Clean Engineering Config + Focus Areas */}
              <div className="relative z-10 mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="theme-tile rounded-2xl border border-white/10 bg-[#0B0C0A]/85 p-4 font-mono text-[11px] text-neutral-300 shadow-sm">
                  <div className="mb-2.5 flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-neutral-500" />
                    <span className="size-2 rounded-full bg-neutral-500" />
                    <span className="size-2 rounded-full bg-[var(--accent-lime)]" />
                    <span className="ml-2 text-[10px] text-neutral-400">stack.config.ts</span>
                  </div>
                  <p className="text-neutral-400">const builder = &#123;</p>
                  <p className="theme-tile-text pl-3 text-white">
                    frontend: <span className="theme-accent-text font-semibold">&apos;Next.js + TS&apos;</span>,
                  </p>
                  <p className="theme-tile-text pl-3 text-white">
                    design: <span className="theme-accent-text font-semibold">&apos;Figma Systems&apos;</span>,
                  </p>
                  <p className="theme-tile-text pl-3 text-white">
                    cms: <span className="theme-accent-text font-semibold">&apos;Strapi 5 API&apos;</span>,
                  </p>
                  <p className="text-neutral-400">&#125;;</p>
                </div>

                <div className="theme-tile flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1B1E1A]/90 p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                      Focus Areas
                    </span>
                    <span className="rounded-full bg-[var(--accent-lime)] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B0C0A]">
                      ACTIVE
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="theme-sub-card flex items-center justify-between rounded-lg bg-black/40 px-3 py-1.5 text-xs">
                      <span className="theme-tile-text font-semibold text-white">Operations Dashboards</span>
                      <span className="font-mono text-[10px] font-semibold text-neutral-400">Next.js</span>
                    </div>
                    <div className="theme-sub-card flex items-center justify-between rounded-lg bg-black/40 px-3 py-1.5 text-xs">
                      <span className="theme-tile-text font-semibold text-white">GovTech Systems</span>
                      <span className="font-mono text-[10px] font-semibold text-neutral-400">Laravel</span>
                    </div>
                    <div className="theme-sub-card flex items-center justify-between rounded-lg bg-black/40 px-3 py-1.5 text-xs">
                      <span className="theme-tile-text font-semibold text-white">Brand &amp; UI Systems</span>
                      <span className="font-mono text-[10px] font-semibold text-neutral-400">Figma</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle 3-Column Clean Snapshot */}
              <div className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="theme-tile rounded-2xl border border-white/10 bg-black/45 px-3.5 py-2.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    WORKFLOW
                  </p>
                  <p className="theme-tile-text mt-1 text-xs font-semibold text-white">
                    Figma → Next.js → Strapi
                  </p>
                </div>
                <div className="theme-tile rounded-2xl border border-white/10 bg-black/45 px-3.5 py-2.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    CORE STACK
                  </p>
                  <p className="theme-tile-text mt-1 text-xs font-semibold text-white">
                    TS · React · SQL · Laravel
                  </p>
                </div>
                <div className="theme-tile rounded-2xl border border-white/10 bg-black/45 px-3.5 py-2.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    EDUCATION
                  </p>
                  <p className="theme-tile-text mt-1 text-xs font-semibold text-white">
                    B.Sc. Computer Science
                  </p>
                </div>
              </div>

              {/* Signature Accent Banner + Vertical Bars */}
              <div className="relative z-10 flex items-center gap-2">
                <div className="flex-1 rounded-sm bg-[var(--accent-lime)] px-4 py-2.5 text-[#0B0C0A] shadow-lg">
                  <p className="text-xs font-black tracking-wide uppercase sm:text-sm">
                    SOFTWARE ENGINEER · FRONTEND &amp; UI/UX
                  </p>
                  <p className="text-[11px] font-semibold text-[#0B0C0A]/80">
                    Perum DAMRI · PT Altindo · SGA · Diskominfo Depok
                  </p>
                </div>
                <div className="hidden h-12 w-2 rounded-sm bg-[var(--accent-lime)] sm:block" />
                <div className="hidden h-12 w-1.5 rounded-sm bg-[var(--accent-lime)]/80 sm:block" />
              </div>
            </SpotlightCard>

            {/* Right Tall Monochrome Portrait Card */}
            <div className="theme-card-border relative h-[360px] overflow-hidden rounded-[26px] border border-white/10 bg-[var(--bg-card)] shadow-sm sm:h-[400px] md:col-span-5 md:h-auto md:min-h-[360px] md:max-h-[410px]">
              <IdeaLightbulbDoodle className="pointer-events-none absolute left-3 top-3 z-20 size-14" />
              <img
                src="/images/deni-portrait.png"
                alt={setting.ownerName}
                className="absolute inset-0 h-full w-full object-cover object-top opacity-90 grayscale contrast-115 transition duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">{setting.ownerName}</p>
                  <p className="text-xs text-neutral-300">{setting.location}</p>
                </div>
                <Link
                  href="/about"
                  className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-[var(--accent-lime)] hover:text-[#0B0C0A]"
                >
                  Full Profile →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* =========================================================
          4. MY CAPABILITIES
          ========================================================= */}
      <div className="relative z-10">
        <CapabilitiesSection services={services} />
      </div>

      {/* =========================================================
          5. BOLD SPARKLE DIVIDER ("Code ✦ Design ✦ Story")
          ========================================================= */}
      <section aria-hidden="true" className="relative z-10 mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="theme-surface-text flex flex-wrap items-center justify-center gap-4 text-center font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:gap-7 sm:text-5xl">
          <span>Code</span>
          <LimeSparkle className="size-6 sm:size-8" />
          <span>Design</span>
          <LimeSparkle className="size-6 sm:size-8" />
          <span>Story</span>
        </div>
        <div className="mt-7 flex items-center justify-center gap-3">
          <div className="theme-divider h-px flex-1 bg-white/15" />
          <LimeSparkle className="size-4" />
          <div className="theme-divider h-px flex-1 bg-white/15" />
        </div>
      </section>

      {/* =========================================================
          6. SELECTED PROJECTS & JOURNEY (Scroll Sticky Stacking Cards)
          ========================================================= */}
      <div className="relative z-10">
        <ProjectsShowcaseSection
          projects={projects}
          experiences={experiences}
          skills={skills}
        />
      </div>

      {/* =========================================================
          7. PERSONAL NOTES & STORIES
          ========================================================= */}
      <div className="relative z-10">
        <StoriesCarouselSection stories={stories} />
      </div>

      {/* =========================================================
          8. SCROLL-DRIVEN TICKER RIBBON WITH ENTRANCE ANIMATION
          ========================================================= */}
      <ScrollTickerRibbon items={tickerItems} />

      {/* =========================================================
          9. CONTACT CTA + BRIGHT ACCENT FOOTER
          ========================================================= */}
      <div className="relative z-10">
        <ContactFooterSection setting={setting} />
      </div>
    </main>
  );
}
