'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { LimeSunburst } from '@/components/Doodles';
import type { SiteSetting } from '@/types';

interface ContactFooterSectionProps {
  setting: SiteSetting;
}

export function ContactFooterSection({ setting }: ContactFooterSectionProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [showMessageInput, setShowMessageInput] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          message:
            message.trim() ||
            `Hi Deni, I would like to connect via your portfolio website (${email.trim()}).`,
          source: 'footer-cta',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Failed to send note. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback('Message sent! I will get back to you soon.');
      setEmail('');
      setMessage('');
      setShowMessageInput(false);
    } catch {
      setStatus('error');
      setFeedback('Connection failed. You can email directly at ' + setting.email);
    }
  }

  return (
    <footer id="contact" className="mx-auto max-w-[1400px] px-4 pb-8 pt-10 sm:px-6 lg:px-8">
      {/* Top CTA Area with Overlapping Cutout Portrait */}
      <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl pb-8 md:pb-12">
          <h2 className="theme-surface-text text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Get in Touch
          </h2>
          <p className="theme-surface-muted mt-3 max-w-md text-sm leading-relaxed text-[#9CA396]">
            Open to frontend engineering, UI/UX design, or product collaborations.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <div className="theme-card-border flex flex-col gap-2 rounded-3xl border border-white/15 bg-[var(--bg-card)] p-1.5 shadow-sm sm:flex-row sm:items-center sm:rounded-full">
              <input
                type="email"
                required
                value={email}
                onFocus={() => setShowMessageInput(true)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                aria-label="Your email"
                className="theme-surface-text w-full bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-2.5 text-xs font-extrabold text-[#0B0C0A] transition hover:opacity-90 disabled:opacity-60"
              >
                <Send className="size-3.5" />
                <span>{status === 'loading' ? 'Sending...' : 'Send note'}</span>
              </button>
            </div>

            {showMessageInput && (
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a quick note or topic (optional)..."
                aria-label="Quick message"
                className="theme-card-border theme-surface-text w-full rounded-2xl border border-white/15 bg-[var(--bg-card)] px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[var(--accent-lime)] focus:outline-none"
              />
            )}

            {feedback && (
              <p
                className={`flex items-center gap-2 text-xs font-medium ${
                  status === 'success' ? 'text-[var(--accent-lime)]' : 'text-rose-400'
                }`}
              >
                {status === 'success' && <CheckCircle2 className="size-4 shrink-0" />}
                <span>{feedback}</span>
              </p>
            )}
          </form>
        </div>

        {/* Overlapping Cutout Portrait on the Right matching reference */}
        <div className="relative mx-auto -mb-5 w-56 shrink-0 md:mx-0 md:w-64">
          <img
            src="/images/deni-3d-cutout.png"
            alt={setting.ownerName}
            className="h-auto w-full object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Massive Accent Footer Card matching reference (Zero Admin Links, Zero Phone Numbers!) */}
      <div className="relative z-10 rounded-[32px] bg-[var(--accent-lime)] p-7 text-[#0B0C0A] sm:p-10">
        {/* Top Row: Brand + Bio */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-7 md:flex-row md:items-center">
          <Link href="/" className="flex items-center gap-2.5 text-2xl font-black tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#0B0C0A]">
              <LimeSunburst className="size-5" />
            </span>
            <span>{setting.siteName}</span>
          </Link>
          <p className="max-w-md text-xs font-medium leading-relaxed text-[#0B0C0A]/80">
            {setting.ownerName} — {setting.roleTitle}. Based in {setting.location}, open for software engineering, UI/UX design, and product collaboration.
          </p>
        </div>

        {/* 4-Column Links Grid (100% Public-Safe) */}
        <div className="grid grid-cols-2 gap-8 py-8 sm:grid-cols-4">
          <div>
            <h3 className="text-[11px] font-black tracking-wider uppercase text-[#0B0C0A]/60">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-bold">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline">
                  About &amp; CV
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:underline">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/cerita" className="hover:underline">
                  Stories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-black tracking-wider uppercase text-[#0B0C0A]/60">
              Featured Work
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-bold">
              <li>
                <Link href="/projects/damri-dashboard-sbu-transbusway" className="hover:underline">
                  DAMRI Dashboard
                </Link>
              </li>
              <li>
                <Link href="/projects/damri-transbusway-landing-page" className="hover:underline">
                  DAMRI Portal
                </Link>
              </li>
              <li>
                <Link href="/projects/diskominfo-depok-internal-app" className="hover:underline">
                  Diskominfo Depok
                </Link>
              </li>
              <li>
                <Link href="/projects/pt-altindo-visual-branding" className="hover:underline">
                  PT Altindo Brand
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-black tracking-wider uppercase text-[#0B0C0A]/60">
              Connect
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-bold">
              <li>
                <a
                  href={setting.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  LinkedIn <ExternalLink className="size-3" />
                </a>
              </li>
              <li>
                <a
                  href={setting.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  GitHub <ExternalLink className="size-3" />
                </a>
              </li>
              <li>
                <a href={`mailto:${setting.email}`} className="hover:underline">
                  Email Me
                </a>
              </li>
              <li>
                <a href={setting.cvUrl} download className="hover:underline">
                  Download CV (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-black tracking-wider uppercase text-[#0B0C0A]/60">
              Location &amp; Availability
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs font-bold">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0" />
                <span>{setting.location}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 size-3.5 shrink-0" />
                <a href={`mailto:${setting.email}`} className="break-all hover:underline">
                  {setting.email}
                </a>
              </li>
              <li className="pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0C0A] px-3 py-1 text-[11px] font-bold text-[var(--accent-lime)]">
                  ● Open to Projects &amp; Roles
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-black/15 pt-5 text-xs font-semibold sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {setting.ownerName} ({setting.siteName}). All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={setting.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex size-8 items-center justify-center rounded-full bg-[#0B0C0A]/10 transition hover:bg-[#0B0C0A] hover:text-[var(--accent-lime)]"
            >
              <Github className="size-4" />
            </a>
            <a
              href={setting.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex size-8 items-center justify-center rounded-full bg-[#0B0C0A]/10 transition hover:bg-[#0B0C0A] hover:text-[var(--accent-lime)]"
            >
              <Linkedin className="size-4" />
            </a>
            <a
              href={`mailto:${setting.email}`}
              aria-label="Email"
              className="flex size-8 items-center justify-center rounded-full bg-[#0B0C0A]/10 transition hover:bg-[#0B0C0A] hover:text-[var(--accent-lime)]"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
