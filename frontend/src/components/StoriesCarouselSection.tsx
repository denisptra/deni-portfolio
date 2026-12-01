'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, Pin } from 'lucide-react';
import { SpotlightCard } from '@/components/MotionPrimitives';
import { StoryLikeButton } from '@/components/StoryLikeButton';
import {
  STORY_MOOD_FILTERS,
  formatStoryReadTime,
  getStoryMoodLabel,
  type StoryMoodFilter,
} from '@/lib/story-utils';
import type { StoryItem } from '@/types';

interface StoriesCarouselSectionProps {
  stories: StoryItem[];
}

export function StoriesCarouselSection({ stories }: StoriesCarouselSectionProps) {
  const [selectedMood, setSelectedMood] = useState<StoryMoodFilter>('All');
  const [offset, setOffset] = useState(0);

  const filtered = useMemo(() => {
    if (selectedMood === 'All') return stories;
    return stories.filter((s) => s.mood === selectedMood);
  }, [stories, selectedMood]);

  const visibleCount = 3;
  const maxOffset = Math.max(0, filtered.length - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);
  const visibleStories = filtered.slice(safeOffset, safeOffset + visibleCount);

  return (
    <section id="cerita" className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[var(--accent-lime)]/30 bg-[#0B0C0A] px-3 py-1 text-xs font-semibold text-[var(--accent-lime)]">
            <BookOpen className="size-3.5" />
            <span>Personal Notes · Powered by Strapi CMS</span>
          </div>
          <h2 className="theme-surface-text text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Personal{' '}
            <span className="inline-block rounded-lg bg-[var(--accent-lime)] px-3 py-0.5 italic text-[#0B0C0A]">
              Notes &amp; Stories
            </span>
          </h2>
          <p className="theme-surface-muted mt-2 max-w-lg text-sm text-[#9CA396]">
            Casual notes on code, internships, and UI/UX—managed in Strapi CMS.
          </p>
        </div>

        <Link
          href="/cerita"
          className="theme-pill-surface inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-white transition hover:border-[var(--accent-lime)]"
        >
          <span>All Stories</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {/* Animated Mood Filter Pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        {STORY_MOOD_FILTERS.map((mood) => {
          const active = mood.value === selectedMood;
          return (
            <button
              key={mood.value}
              type="button"
              onClick={() => {
                setSelectedMood(mood.value);
                setOffset(0);
              }}
              className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'text-[#0B0C0A]'
                  : 'theme-pill-surface border border-white/10 bg-[var(--bg-card)] text-neutral-300 hover:border-white/25'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="storyMoodPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[var(--accent-lime)]"
                />
              )}
              <span className="relative z-10">{mood.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3-Card Carousel with Spotlight & Reaction Button */}
      {visibleStories.length === 0 ? (
        <div className="theme-card-border theme-surface-muted rounded-3xl border border-white/10 bg-[var(--bg-card)] p-8 text-center text-sm text-neutral-400">
          No stories in <strong className="theme-surface-text text-white">{getStoryMoodLabel(selectedMood)}</strong> yet. Check back soon!
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedMood}-${safeOffset}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {visibleStories.map((story) => (
              <motion.div key={story.documentId} whileHover={{ y: -5 }} className="flex">
                <SpotlightCard className="theme-card-border flex w-full flex-col justify-between rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm transition-colors hover:border-[var(--accent-lime)]/60">
                  <Link href={`/cerita/${story.slug}`} className="group block">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src="/images/deni-avatar.jpg"
                          alt="Deni Trio Saputra"
                          className="size-10 rounded-full border border-black/15 object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="rounded-full bg-[#0B0C0A] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-lime)]">
                              {getStoryMoodLabel(story.mood)}
                            </span>
                            {story.isPinned && (
                              <Pin className="size-3 text-[var(--accent-lime)]" aria-label="Pinned" />
                            )}
                          </div>
                          <p className="theme-surface-muted mt-1 font-mono text-[11px] text-neutral-400">
                            {story.publishedDate} · {formatStoryReadTime(story.readTime)}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="font-serif text-4xl font-black leading-none text-[var(--accent-lime)]"
                      >
                        &ldquo;
                      </span>
                    </div>

                    <h3 className="theme-surface-text mt-5 text-lg font-bold leading-snug text-white transition-colors group-hover:opacity-80">
                      {story.title}
                    </h3>
                    <p className="theme-surface-muted mt-2.5 line-clamp-3 text-sm leading-relaxed text-neutral-400">
                      {story.excerpt}
                    </p>
                  </Link>

                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-neutral-500/15 pt-4">
                    <StoryLikeButton
                      documentId={story.documentId}
                      initialLikes={story.likes}
                      compact
                    />
                    <Link
                      href={`/cerita/${story.slug}`}
                      className="theme-surface-text inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 transition hover:opacity-75"
                    >
                      <span>Read story</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Prev / Next Circular Buttons */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setOffset((o) => Math.max(0, o - 1))}
          disabled={safeOffset === 0}
          aria-label="Previous story"
          className="theme-pill-surface flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[var(--accent-lime)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowLeft className="size-4" />
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setOffset((o) => Math.min(maxOffset, o + 1))}
          disabled={safeOffset >= maxOffset}
          aria-label="Next story"
          className="theme-pill-surface flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[var(--accent-lime)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowRight className="size-4" />
        </motion.button>
      </div>
    </section>
  );
}
