import React from 'react';

export function LimeSunburst({ className = 'size-8' }: { className?: string }) {
  const rays = Array.from({ length: 16 });
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {rays.map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <line
            key={i}
            x1="32"
            y1="4"
            x2="32"
            y2="22"
            stroke="var(--accent-lime)"
            strokeWidth="3.2"
            strokeLinecap="round"
            transform={`rotate(${angle} 32 32)`}
          />
        );
      })}
      <circle cx="32" cy="32" r="5" fill="var(--accent-lime)" />
    </svg>
  );
}

export function LimeSparkle({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 1C16.9 9.8 22.2 15.1 31 16C22.2 16.9 16.9 22.2 16 31C15.1 22.2 9.8 16.9 1 16C9.8 15.1 15.1 9.8 16 1Z"
        fill="var(--accent-lime)"
      />
    </svg>
  );
}

export function BurstStroke({ className = 'size-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 12L18 15M4 21L17 20M9 29L19 24"
        stroke="var(--accent-lime)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CurlyLoopArrow({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 84" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 10C6 28 18 46 34 42C45 39 47 26 37 24C27 22 23 36 31 48C39 60 58 64 76 58"
        stroke="#141612"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M67 51L78 57.5L69 66"
        stroke="#141612"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IdeaLightbulbDoodle({ className = 'size-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 40C18 35 16 26 21 19C26 12 36 12 42 18C48 24 46 34 39 40L38 46H25L24 40Z"
        stroke="#EF4444"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M27 50H36M28.5 54H34.5"
        stroke="#EF4444"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M31.5 6V10M13 15L16.5 18.5M50 15L46.5 18.5M9 29H13.5M50 29H54.5"
        stroke="var(--accent-lime)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OrganicLimeBlob({ className = 'size-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path
        d="M42.5 7C55.4 7 69.2 15.8 72.1 29.3C75.1 43.1 65.8 57.7 52.8 64.9C39.6 72.2 22.9 71.9 13.7 61.1C4.4 50.2 5.3 32.1 13.6 20.1C21.8 8.3 29.7 7 42.5 7Z"
        fill="var(--accent-lime)"
      />
    </svg>
  );
}
