'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { LimeSparkle } from '@/components/Doodles';

interface ScrollTickerRibbonProps {
  items: string[];
}

export function ScrollTickerRibbon({ items }: ScrollTickerRibbonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.5,
  });

  // Noticeable horizontal scroll-linked travel while scrolling past the ribbon
  const x = useTransform(smoothProgress, [0, 1], [60, -680]);

  const repeated = [...items, ...items, ...items, ...items, ...items];

  return (
    <motion.div
      ref={wrapperRef}
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 my-10 w-full overflow-x-clip py-5"
    >
      <div className="theme-ribbon-strip -ml-[10vw] w-[120vw] -rotate-1 border-y py-3.5 shadow-xl">
        <motion.div
          style={{ x }}
          className="flex w-max items-center gap-8 will-change-transform"
        >
          {repeated.map((label, i) => (
            <div key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight sm:text-base">
                {label}
              </span>
              <LimeSparkle className="size-4 shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
