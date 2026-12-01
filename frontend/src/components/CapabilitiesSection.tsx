'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import type { ServiceItem } from '@/types';

interface CapabilitiesSectionProps {
  services: ServiceItem[];
}

function InteractiveCapabilityWidget({ mockupKey }: { mockupKey: string }) {
  const [roundedMode, setRoundedMode] = useState<'pill' | 'sharp'>('pill');
  const [pingResult, setPingResult] = useState<string | null>(null);
  const [activeSwatch, setActiveSwatch] = useState('var(--accent-lime)');

  if (mockupKey === 'ui-ux') {
    return (
      <div className="mt-3 rounded-2xl border border-white/10 bg-[#0B0C0A] p-3 text-white shadow-sm">
        <div className="flex items-center justify-between text-[10px] text-neutral-400">
          <span className="font-mono uppercase">Interactive Token Demo</span>
          <button
            type="button"
            onClick={() => setRoundedMode((m) => (m === 'pill' ? 'sharp' : 'pill'))}
            className="rounded-full bg-[var(--accent-lime)]/20 px-2 py-0.5 font-mono font-bold text-[var(--accent-lime)] hover:bg-[var(--accent-lime)]/30"
          >
            radius: {roundedMode}
          </button>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <motion.div
            layout
            className={`flex-1 bg-[var(--accent-lime)] px-3 py-1.5 text-center text-[11px] font-extrabold text-[#0B0C0A] ${
              roundedMode === 'pill' ? 'rounded-full' : 'rounded-md'
            }`}
          >
            Primary CTA
          </motion.div>
          <motion.div
            layout
            className={`flex-1 border border-white/25 bg-white/10 px-3 py-1.5 text-center text-[11px] font-semibold text-white ${
              roundedMode === 'pill' ? 'rounded-full' : 'rounded-md'
            }`}
          >
            Secondary
          </motion.div>
        </div>
      </div>
    );
  }

  if (mockupKey === 'frontend') {
    const bars = [58, 84, 72, 95, 88];
    return (
      <div className="mt-3 rounded-2xl border border-white/10 bg-[#0B0C0A] p-3 text-white shadow-sm">
        <div className="flex items-center justify-between text-[10px] text-neutral-400">
          <span className="font-mono uppercase">Live Telemetry Bars</span>
          <span className="font-mono text-[var(--accent-lime)]">60fps</span>
        </div>
        <div className="mt-2.5 flex h-12 items-end gap-1.5">
          {bars.map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ height: 0 }}
              animate={{ height: `${val}%` }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: 'easeOut' }}
              className="flex-1 rounded-t-md bg-[var(--accent-lime)]"
              style={{ opacity: 0.45 + idx * 0.13 }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (mockupKey === 'backend') {
    return (
      <div className="mt-3 rounded-2xl border border-white/10 bg-[#0B0C0A] p-3 text-white shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] text-neutral-400">GET /api/stories</span>
          <button
            type="button"
            onClick={() => setPingResult('200 OK · Strapi 5 Ready')}
            className="rounded-full bg-[var(--accent-lime)] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#0B0C0A] transition hover:opacity-90"
          >
            Test Ping
          </button>
        </div>
        <p className="mt-2 font-mono text-[11px] text-[var(--accent-lime)]">
          {pingResult || '{ status: "connected", engine: "Strapi 5" }'}
        </p>
      </div>
    );
  }

  const swatches = ['var(--accent-lime)', '#FFFFFF', '#38BDF8'];
  return (
    <div className="mt-3 rounded-2xl border border-white/10 bg-[#0B0C0A] p-3 text-white shadow-sm">
      <div className="flex items-center justify-between text-[10px] text-neutral-400">
        <span className="font-mono uppercase">Brand Swatch Switcher</span>
        <span className="font-mono text-white">
          {activeSwatch === 'var(--accent-lime)' ? 'Accent' : activeSwatch}
        </span>
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        {swatches.map((hex) => (
          <button
            key={hex}
            type="button"
            onClick={() => setActiveSwatch(hex)}
            aria-label={`Select color ${hex}`}
            className="flex size-7 items-center justify-center rounded-full border border-white/25 transition hover:scale-110"
            style={{ backgroundColor: hex }}
          >
            {activeSwatch === hex && <Check className="size-3.5 text-[#0B0C0A]" />}
          </button>
        ))}
        <span
          className="ml-auto rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0B0C0A]"
          style={{ backgroundColor: activeSwatch }}
        >
          Brand Active
        </span>
      </div>
    </div>
  );
}

export function CapabilitiesSection({ services }: CapabilitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex] || services[0];

  return (
    <section id="services" className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="theme-card-border relative rounded-[32px] border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm sm:p-10 lg:p-12">
        {/* Vertical Lime Tab ("WHAT I DO") matching reference left edge */}
        <div
          aria-hidden="true"
          className="absolute -left-3 top-14 hidden rounded-md bg-[var(--accent-lime)] px-2 py-3 text-[10px] font-extrabold tracking-[0.18em] text-[#0B0C0A] uppercase shadow-md sm:block"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          WHAT I DO
        </div>

        {/* Heading Row */}
        <div className="mb-8 max-w-xl">
          <h2 className="theme-surface-text text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            My{' '}
            <span className="inline-block rounded-lg bg-[var(--accent-lime)] px-3 py-0.5 italic text-[#0B0C0A]">
              Capabilities
            </span>
          </h2>
          <p className="theme-surface-muted mt-3 text-sm leading-relaxed text-[#9CA396]">
            Select or hover a capability to inspect the deliverables and interactive demo.
          </p>
        </div>

        {/* Main 12-Col Split matching reference */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: 01-04 Interactive Pills with Framer Motion layoutId */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.documentId}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="theme-pill-surface group relative flex w-full items-center justify-between rounded-full border border-white/10 bg-[#111310] px-5 py-4 text-left transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="capabilityActivePill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full border-2 border-[var(--accent-lime)] bg-[#1B1F19]/90"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? 'text-[var(--accent-lime)]' : 'text-neutral-500'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`text-sm font-semibold sm:text-base ${
                        isActive ? 'text-white' : 'theme-surface-text text-neutral-300'
                      }`}
                    >
                      {service.title}
                    </span>
                  </span>
                  <span
                    className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-lime)] text-[#0B0C0A]'
                        : 'bg-neutral-500/15 text-neutral-400 group-hover:bg-neutral-500/25'
                    }`}
                  >
                    <ArrowRight className="size-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Middle: Monochrome Visual + Animated Active Capability Overlay */}
          <div className="theme-cap-preview relative flex min-h-[310px] flex-col justify-between overflow-hidden rounded-3xl border p-5 lg:col-span-4">
            <img
              src="/images/deni-portrait.png"
              alt={active?.title || 'Deni Capability'}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-15 grayscale contrast-125"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0C0A] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-lime)] backdrop-blur-sm">
                <Sparkles className="size-3" />
                CAPABILITY {active?.number}
              </span>
              <span className="size-2.5 animate-pulse rounded-full bg-[var(--accent-lime)] ring-2 ring-[#0B0C0A]/20" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active?.documentId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 mt-6 space-y-3"
              >
                <h3 className="text-xl font-bold">{active?.title}</h3>
                <p className="theme-surface-muted text-xs leading-relaxed text-neutral-300">
                  {active?.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {active?.highlights.map((item) => (
                    <span
                      key={item}
                      className="theme-sub-card rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <InteractiveCapabilityWidget mockupKey={active?.mockupKey || 'ui-ux'} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Two Stacked Cards (Adaptive Surface + Bright Lime) */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="flex flex-1">
              <Link
                href="/cerita"
                className="theme-cap-story group flex w-full flex-col justify-between rounded-3xl border p-5 transition-colors"
              >
                <p className="theme-surface-muted text-sm leading-relaxed text-neutral-300">
                  Curious about the notes and lessons behind the work?
                </p>
                <div className="mt-6 flex items-end justify-between">
                  <span className="text-lg font-bold leading-tight">
                    Read
                    <br />
                    Stories
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#0B0C0A] text-white transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[var(--accent-lime)] group-hover:text-[#0B0C0A]">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="flex flex-1">
              <Link
                href="#contact"
                className="group flex w-full flex-col justify-between rounded-3xl bg-[var(--accent-lime)] p-5 text-[#0B0C0A]"
              >
                <p className="text-xs font-semibold leading-relaxed text-[#141612]/80">
                  Have a project in mind or looking for an engineer &amp; designer?
                </p>
                <div className="mt-6 flex items-end justify-between">
                  <span className="text-lg font-extrabold leading-tight">
                    Let&apos;s
                    <br />
                    Talk
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full bg-white text-[#0B0C0A] shadow-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
