import { useId } from "react";

interface CelestialHorizonProps {
  readonly className?: string;
}

const HORIZON_STARS = [
  { cx: 112, cy: 84, r: 1.8, cls: "motion-twinkle-a" },
  { cx: 214, cy: 52, r: 1.3, cls: "motion-twinkle-b" },
  { cx: 342, cy: 96, r: 2.1, cls: "motion-twinkle-c" },
  { cx: 486, cy: 42, r: 1.4, cls: "motion-twinkle-a" },
  { cx: 640, cy: 68, r: 1.2, cls: "motion-twinkle-b" },
  { cx: 792, cy: 44, r: 1.9, cls: "motion-twinkle-c" },
  { cx: 938, cy: 88, r: 2.2, cls: "motion-twinkle-a" },
  { cx: 1066, cy: 54, r: 1.5, cls: "motion-twinkle-b" },
  { cx: 1184, cy: 92, r: 1.8, cls: "motion-twinkle-c" },
  { cx: 1296, cy: 64, r: 1.4, cls: "motion-twinkle-a" },
] as const;

export function CelestialHorizon({ className = "" }: CelestialHorizonProps) {
  const horizonGlowId = useId();
  const arcFadeId = useId();
  const shootGradId = useId();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`.trim()}
    >
      {/* Horizon-shaped ambient atmosphere */}
      <div
        className="motion-glow-breathe absolute inset-x-0 bottom-0 h-[78%]"
        style={{
          background:
            "radial-gradient(ellipse 74% 56% at 50% 100%, var(--aurora-secondary) 0%, var(--aurora-primary) 42%, transparent 78%)",
        }}
      />

      <svg
        focusable="false"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={arcFadeId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--decorative-lavender)" stopOpacity="0" />
            <stop offset="22%" stopColor="var(--decorative-line-strong)" stopOpacity="0.58" />
            <stop offset="50%" stopColor="var(--decorative-gold)" stopOpacity="0.82" />
            <stop offset="78%" stopColor="var(--decorative-line-strong)" stopOpacity="0.58" />
            <stop offset="100%" stopColor="var(--decorative-lavender)" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={horizonGlowId} cx="50%" cy="100%" r="55%">
            <stop offset="0%" stopColor="var(--decorative-rose)" stopOpacity="0.18" />
            <stop offset="65%" stopColor="var(--decorative-lavender)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--decorative-lavender)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={shootGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.92" />
          </linearGradient>
        </defs>

        {/* Large partial celestial horizon orbits */}
        <path
          d="M -60 410 A 840 310 0 0 1 1500 410"
          stroke={`url(#${arcFadeId})`}
          strokeWidth="1.25"
        />
        <path
          d="M 40 420 A 740 265 0 0 1 1400 420"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.9"
          strokeDasharray="4 8"
        />
        <ellipse cx="720" cy="420" rx="680" ry="220" fill={`url(#${horizonGlowId})`} />

        {/* Subtle constellation framing upper left and upper right */}
        <path
          d="M 112 84 L 214 52 L 342 96"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.85"
        />
        <path
          d="M 938 88 L 1066 54 L 1184 92 L 1296 64"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.85"
        />

        {/* Star clusters */}
        {HORIZON_STARS.map((star, idx) => (
          <circle
            key={idx}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill={idx % 3 === 0 ? "var(--decorative-gold)" : "var(--decorative-lavender)"}
            fillOpacity={idx % 3 === 0 ? 0.85 : 0.65}
            className={star.cls}
          />
        ))}

        {/* Champagne four-point sparkles */}
        <path
          d="M 342 86 C 342.5 91.5 345 94 350.5 94.5 C 345 95 342.5 97.5 342 103 C 341.5 97.5 339 95 333.5 94.5 C 339 94 341.5 91.5 342 86 Z"
          fill="var(--decorative-gold)"
          className="motion-twinkle-b"
        />
        <path
          d="M 1066 46 C 1066.4 50.5 1068.5 52.6 1073 53 C 1068.5 53.4 1066.4 55.5 1066 60 C 1065.6 55.5 1063.5 53.4 1059 53 C 1063.5 52.6 1065.6 50.5 1066 46 Z"
          fill="var(--decorative-gold)"
          className="motion-twinkle-a"
        />

        {/* Occasional slow shooting star */}
        <line
          x1="1080"
          y1="26"
          x2="860"
          y2="112"
          stroke={`url(#${shootGradId})`}
          strokeWidth="1.4"
          strokeLinecap="round"
          pathLength={1}
          className="motion-shooting-cycle-slow"
        />
      </svg>
    </div>
  );
}
