import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { ReadingProgressBar } from '@/components/MotionPrimitives';
import { StoryLikeButton } from '@/components/StoryLikeButton';
import { ContactFooterSection } from '@/components/ContactFooterSection';
import { formatStoryReadTime, getStoryMoodLabel } from '@/lib/story-utils';
import { getPortfolioData, getStoryBySlug } from '@/lib/strapi';

export const dynamic = 'force-dynamic';

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ story, related }, { setting }] = await Promise.all([
    getStoryBySlug(slug),
    getPortfolioData(),
  ]);

  if (!story) {
    notFound();
  }

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[var(--bg-obsidian)] text-[var(--text-light)]">
      <ReadingProgressBar />
      <Navbar siteName={setting.siteName} activePath="/cerita" floatingHero />
      <div className="mx-auto max-w-[1400px] px-3 pt-2 sm:px-6 sm:pt-4 lg:px-8">
        <div className="theme-hero-card rounded-[32px] px-5 pb-10 pt-20 sm:rounded-[40px] sm:px-10 sm:pt-24">
          <div className="mx-auto mt-4 max-w-3xl">
            <Link
              href="/cerita"
              className="theme-hero-muted inline-flex items-center gap-1.5 text-xs font-bold hover:opacity-80"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back to Stories</span>
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[var(--accent-lime)] px-3.5 py-1 text-xs font-extrabold text-[#0B0C0A]">
                {getStoryMoodLabel(story.mood)}
              </span>
              <span className="theme-hero-muted inline-flex items-center gap-1.5 font-mono text-xs">
                <Calendar className="size-3.5" />
                {story.publishedDate}
              </span>
              <span className="theme-hero-muted inline-flex items-center gap-1.5 font-mono text-xs">
                <Clock className="size-3.5" />
                {formatStoryReadTime(story.readTime)}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {story.title}
            </h1>
            <p className="theme-hero-muted mt-4 text-base leading-relaxed">{story.excerpt}</p>

            <div className="mt-6 flex items-center gap-3 border-t border-neutral-500/20 pt-5">
              <img
                src="/images/deni-avatar.jpg"
                alt={setting.ownerName}
                className="size-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold">{setting.ownerName}</p>
                <p className="theme-hero-muted text-xs">{setting.roleTitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {story.coverImageUrl && (
          <div className="mb-8 overflow-hidden rounded-3xl border border-white/10">
            <img
              src={story.coverImageUrl}
              alt={story.title}
              className="max-h-96 w-full object-cover"
            />
          </div>
        )}

        <MarkdownRenderer content={story.body} />

        {/* Interactive Reaction Bar */}
        <div className="theme-card-border mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-[var(--text-light)]">Found this relatable or helpful?</p>
            <p className="theme-surface-muted mt-0.5 text-xs text-neutral-400">
              Leave a like—counts sync directly with Strapi CMS.
            </p>
          </div>
          <StoryLikeButton documentId={story.documentId} initialLikes={story.likes} />
        </div>

        {/* Related Stories */}
        {related.length > 0 && (
          <div className="mt-14 border-t border-neutral-500/20 pt-10">
            <h2 className="text-xl font-extrabold text-[var(--text-light)]">More Stories</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.slice(0, 2).map((item) => (
                <Link
                  key={item.documentId}
                  href={`/cerita/${item.slug}`}
                  className="theme-card-border group rounded-2xl border border-white/10 bg-[var(--bg-card)] p-5 shadow-sm transition hover:border-[var(--accent-lime)]/60"
                >
                  <span className="rounded-full bg-[#0B0C0A] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-lime)]">
                    {getStoryMoodLabel(item.mood)}
                  </span>
                  <h3 className="theme-surface-text mt-3 text-base font-bold text-white group-hover:opacity-80">
                    {item.title}
                  </h3>
                  <p className="theme-surface-muted mt-2 inline-flex items-center gap-1 text-xs font-semibold text-neutral-400 group-hover:text-[var(--text-light)]">
                    Read story <ArrowRight className="size-3.5" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <ContactFooterSection setting={setting} />
    </main>
  );
}
