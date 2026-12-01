'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { LimeSunburst } from '@/components/Doodles';

interface NavbarProps {
  siteName?: string;
  activePath?: '/' | '/projects' | '/cerita' | '/about';
  floatingHero?: boolean;
}

export function Navbar({
  siteName = 'denisptra',
  activePath = '/',
  floatingHero = true,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mode, setMode] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-mode');
    if (current === 'light' || current === 'dark') {
      setMode(current);
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function toggleMode() {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    document.documentElement.setAttribute('data-mode', next);
    try {
      localStorage.setItem('denisptra-mode', next);
    } catch {
      // Ignore storage error
    }
  }

  const isDark = mode === 'dark';

  const linkClass = (active: boolean) => {
    if (isDark) {
      return `rounded-full px-3 py-1 text-xs sm:text-sm font-semibold transition-all ${
        active
          ? 'bg-[var(--accent-lime)] text-[#0B0C0A]'
          : 'text-neutral-700 hover:bg-neutral-100 hover:text-[#0B0C0A]'
      }`;
    }
    return `rounded-full px-3 py-1 text-xs sm:text-sm font-semibold transition-all ${
      active
        ? 'bg-[var(--accent-lime)] text-[#0B0C0A]'
        : 'text-neutral-300 hover:bg-white/10 hover:text-white'
    }`;
  };

  return (
    <header
      className={`sticky top-3 z-40 mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-10 ${
        floatingHero ? '-mb-[66px] pt-5 sm:-mb-[72px] sm:pt-6' : 'pt-4'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex w-full items-center justify-between rounded-full px-5 py-2.5 transition-all duration-300 ${
          isDark
            ? scrolled
              ? 'border border-black/10 bg-white/95 text-[#0B0C0A] shadow-[0_14px_38px_rgba(0,0,0,0.45)] backdrop-blur-md'
              : 'border border-black/10 bg-white text-[#0B0C0A] shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
            : scrolled
              ? 'border border-white/15 bg-[#0B0C0A]/92 text-white shadow-[0_12px_36px_rgba(11,12,10,0.2)] backdrop-blur-md'
              : 'bg-[#0B0C0A] text-white shadow-lg'
        }`}
      >
        {/* Left Links (Desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/about" className={linkClass(activePath === '/about')}>
            About
          </Link>
          <Link href="/#services" className={linkClass(false)}>
            Capabilities
          </Link>
        </div>

        {/* Center Brand */}
        <Link
          href="/"
          className={`flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-bold tracking-tight transition-transform hover:scale-[1.02] ${
            isDark ? 'text-[#0B0C0A]' : 'text-white'
          }`}
        >
          <LimeSunburst className="size-6 shrink-0" />
          <span>{siteName}</span>
        </Link>

        {/* Right Links + Dark/Light Toggle (Desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/projects" className={linkClass(activePath === '/projects')}>
            Projects
          </Link>
          <Link href="/cerita" className={linkClass(activePath === '/cerita')}>
            Stories
          </Link>
          <button
            type="button"
            onClick={toggleMode}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`ml-1 inline-flex size-8 items-center justify-center rounded-full border transition ${
              isDark
                ? 'border-black/15 bg-neutral-100 text-[#0B0C0A] hover:border-[#0B0C0A] hover:bg-[var(--accent-lime)]'
                : 'border-white/15 bg-white/10 text-white hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]'
            }`}
          >
            {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </button>
        </div>

        {/* Mobile Actions: Mode Toggle + Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`inline-flex size-9 items-center justify-center rounded-full transition ${
              isDark
                ? 'bg-neutral-100 text-[#0B0C0A] hover:bg-[var(--accent-lime)]'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex size-9 items-center justify-center rounded-full transition ${
              isDark
                ? 'bg-neutral-100 text-[#0B0C0A] hover:bg-neutral-200'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`mx-auto mt-2 w-full rounded-3xl p-4 shadow-xl backdrop-blur-md md:hidden ${
            isDark
              ? 'border border-black/10 bg-white/95 text-[#0B0C0A]'
              : 'border border-white/10 bg-[#0B0C0A]/95 text-white'
          }`}
        >
          <div className="flex flex-col gap-1.5">
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                isDark ? 'text-neutral-800 hover:bg-neutral-100' : 'text-neutral-200 hover:bg-white/10'
              }`}
            >
              About &amp; Experience
            </Link>
            <Link
              href="/#services"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                isDark ? 'text-neutral-800 hover:bg-neutral-100' : 'text-neutral-200 hover:bg-white/10'
              }`}
            >
              Capabilities
            </Link>
            <Link
              href="/projects"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                isDark ? 'text-neutral-800 hover:bg-neutral-100' : 'text-neutral-200 hover:bg-white/10'
              }`}
            >
              Projects
            </Link>
            <Link
              href="/cerita"
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold ${
                isDark
                  ? 'bg-[var(--accent-lime)] text-[#0B0C0A]'
                  : 'text-[var(--accent-lime)] hover:bg-white/10'
              }`}
            >
              Stories &amp; Notes
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-full bg-[var(--accent-lime)] px-4 py-2.5 text-center text-sm font-bold text-[#0B0C0A]"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
