'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface StoryLikeButtonProps {
  documentId: string;
  initialLikes: number;
  compact?: boolean;
}

export function StoryLikeButton({
  documentId,
  initialLikes,
  compact = false,
}: StoryLikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [busy, setBusy] = useState(false);

  async function handleLike(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;

    setBusy(true);
    setLiked(true);
    setBurstKey((k) => k + 1);
    setLikes((prev) => prev + 1);

    try {
      const res = await fetch(`/api/stories/${encodeURIComponent(documentId)}/like`, {
        method: 'POST',
      });
      if (res.ok) {
        const json = (await res.json()) as { likes?: number | null };
        if (typeof json.likes === 'number') {
          setLikes(json.likes);
        }
      }
    } catch {
      // Keep optimistic value cleanly
    } finally {
      setBusy(false);
    }
  }

  return (
    <motion.button
      type="button"
      onClick={handleLike}
      whileTap={{ scale: 0.9 }}
      aria-label={`Like this story (${likes})`}
      className={`relative inline-flex items-center gap-1.5 rounded-full border font-mono font-bold transition-colors ${
        compact ? 'px-2.5 py-1 text-[11px]' : 'px-4 py-2 text-xs'
      } ${
        liked
          ? 'border-[var(--accent-lime)] bg-[var(--accent-lime)]/20 text-[var(--accent-lime)]'
          : 'border-white/15 bg-white/5 text-neutral-300 hover:border-[var(--accent-lime)]/60 hover:text-[var(--accent-lime)]'
      }`}
    >
      <Heart className={`${compact ? 'size-3' : 'size-3.5'} ${liked ? 'fill-[var(--accent-lime)]' : ''}`} />
      <span className="tabular-nums">{likes}</span>

      <AnimatePresence>
        {burstKey > 0 && (
          <motion.span
            key={burstKey}
            initial={{ opacity: 1, y: 0, scale: 0.8 }}
            animate={{ opacity: 0, y: -22, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="pointer-events-none absolute -top-3 right-1 font-mono text-[11px] font-black text-[var(--accent-lime)]"
          >
            +1
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
