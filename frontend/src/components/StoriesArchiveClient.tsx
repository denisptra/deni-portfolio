'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Pin, Search } from 'lucide-react';
import { StoryLikeButton } from '@/components/StoryLikeButton';
import {
  STORY_MOOD_FILTERS,
  formatStoryReadTime,
  getStoryMoodLabel,
  type StoryMoodFilter,
} from '@/lib/story-utils';
import type { StoryItem } from '@/types';

export function StoriesArchiveClient({ stories }: { stories: StoryItem[] }) {
  const [mood, setMood] = useState<StoryMoodFilter>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter((s) => {
      const matchMood = mood === 'All' || s.mood === mood;
      const matchQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.excerpt.toLowerCase().includes(q) ||
        s.body.toLowerCase().includes(q);
      return matchMood && matchQuery;
    });
  }, [stories, mood, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {STORY_MOOD_FILTERS.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMood(m.value)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                mood === m.value
                  ? 'bg-[var(--accent-lime)] text-[#0B0C0A]'
                  : 'theme-pill-surface border border-white/10 bg-[var(--bg-card)] text-neutral-300 hover:border-white/25'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stories..."
            aria-label="Search stories"
            className="theme-card-border theme-surface-text w-full rounded-full border border-white/15 bg-[var(--bg-card)] py-2 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-[var(--accent-lime)] focus:outline-none"
          />
        </div>
      </div>

      {/* Stories Grid */}
      {filtered.length === 0 ? (
        <div className="theme-card-border theme-surface-muted rounded-3xl border border-white/10 bg-[var(--bg-card)] p-12 text-center text-sm text-neutral-400">
          No stories matched your search. Try another keyword or category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((story) => (
            <Link
              key={story.documentId}
              href={`/cerita/${story.slug}`}
              className="theme-card-border group flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[var(--accent-lime)]/60"
            >
              <div>
                {story.coverImageUrl && (
                  <div className="mb-4 overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={story.coverImageUrl}
                      alt={story.title}
                      className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[var(--accent-lime)] px-3 py-0.5 text-xs font-extrabold text-[#0B0C0A]">
                      {getStoryMoodLabel(story.mood)}
                    </span>
                    {story.isPinned && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-neutral-300">
                        <Pin className="size-3 text-[var(--accent-lime)]" />
                        Pinned
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-neutral-400">
                    {story.publishedDate} · {formatStoryReadTime(story.readTime)}
                  </span>
                </div>

                <h2 className="theme-surface-text mt-4 text-xl font-extrabold leading-snug text-white transition-colors group-hover:opacity-80">
                  {story.title}
                </h2>
                <p className="theme-surface-muted mt-2 text-sm leading-relaxed text-neutral-400">{story.excerpt}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-500/15 pt-4">
                <StoryLikeButton
                  documentId={story.documentId}
                  initialLikes={story.likes}
                  compact
                />
                <span className="theme-surface-text inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 group-hover:opacity-80">
                  <span>Read story</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
