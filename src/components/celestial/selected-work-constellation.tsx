import { useId } from "react";

interface SelectedWorkConstellationProps {
  readonly className?: string;
}

export function SelectedWorkConstellation({ className = "" }: SelectedWorkConstellationProps) {
  const shootId = useId();
  const glowId = useId();

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 280 120"
      fill="none"
      className={`pointer-events-none select-none ${className}`.trim()}
    >
      <defs>
        <linearGradient id={shootId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.95" />
        </linearGradient>
        <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Primary asymmetric constellation lines */}
      <path
        d="M 28 76 L 86 44 L 154 64 L 214 28 L 258 46"
        stroke="var(--decorative-line)"
        strokeWidth="1"
        strokeOpacity="0.72"
      />
      <path
        d="M 86 44 L 116 92 L 154 64"
        stroke="var(--decorative-line-soft)"
        strokeWidth="0.85"
        strokeDasharray="3 5"
      />

      {/* Occasional subtle shooting light travelling along the upper edge */}
      <path
        d="M 28 76 L 86 44 L 154 64 L 214 28 L 258 46"
        stroke={`url(#${shootId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
        pathLength={1}
        className="motion-shooting-cycle"
      />

      {/* Six star nodes of varied brightness */}
      <circle cx="28" cy="76" r="2.2" fill="var(--decorative-lavender)" fillOpacity="0.8" />
      <circle cx="86" cy="44" r="2.6" fill="var(--decorative-node)" className="motion-twinkle-b" />
      <circle cx="116" cy="92" r="1.8" fill="var(--decorative-rose)" fillOpacity="0.75" />
      <circle
        cx="154"
        cy="64"
        r="2.3"
        fill="var(--decorative-node-accent)"
        className="motion-twinkle-a"
      />
      <circle cx="258" cy="46" r="2" fill="var(--decorative-lavender)" fillOpacity="0.72" />

      {/* Larger champagne four-point focal star */}
      <path
        d="M 214 14 C 214.8 22.8 219.2 27.2 228 28 C 219.2 28.8 214.8 33.2 214 42 C 213.2 33.2 208.8 28.8 200 28 C 208.8 27.2 213.2 22.8 214 14 Z"
        fill="var(--decorative-gold)"
        filter={`url(#${glowId})`}
        className="motion-twinkle-c"
      />

      {/* Tiny dust accents */}
      <circle cx="58" cy="28" r="1.1" fill="var(--decorative-dust)" />
      <circle cx="188" cy="82" r="1.2" fill="var(--decorative-dust)" />
      <circle cx="242" cy="18" r="1" fill="var(--decorative-gold)" fillOpacity="0.6" />
    </svg>
  );
}
