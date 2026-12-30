import { useId } from "react";

interface CelestialAstrolabeProps {
  readonly className?: string;
}

const TICK_ANGLES = Array.from({ length: 36 }, (_, i) => i * 10);

export function CelestialAstrolabe({ className = "" }: CelestialAstrolabeProps) {
  const glowId = useId();
  const arcGradId = useId();

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 440 440"
      fill="none"
      className={`pointer-events-none select-none ${className}`.trim()}
    >
      <defs>
        <linearGradient id={arcGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.78" />
          <stop offset="55%" stopColor="var(--decorative-lavender)" stopOpacity="0.38" />
          <stop offset="100%" stopColor="var(--decorative-rose)" stopOpacity="0.08" />
        </linearGradient>
        <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer partial graduated ring (slow clockwise rotation) */}
      <g className="motion-orbit-cw">
        <circle
          cx="220"
          cy="220"
          r="196"
          stroke={`url(#${arcGradId})`}
          strokeWidth="1"
          strokeDasharray="340 90 180 65"
        />
        {TICK_ANGLES.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const isMajor = deg % 30 === 0;
          const r1 = isMajor ? 186 : 191;
          const r2 = 196;
          return (
            <line
              key={deg}
              x1={(220 + Math.cos(rad) * r1).toFixed(1)}
              y1={(220 + Math.sin(rad) * r1).toFixed(1)}
              x2={(220 + Math.cos(rad) * r2).toFixed(1)}
              y2={(220 + Math.sin(rad) * r2).toFixed(1)}
              stroke="var(--decorative-gold)"
              strokeWidth={isMajor ? "1.1" : "0.7"}
              strokeOpacity={isMajor ? "0.58" : "0.28"}
            />
          );
        })}
      </g>

      {/* Secondary eccentric elliptical ring (slow counter-clockwise rotation) */}
      <g className="motion-orbit-ccw">
        <ellipse
          cx="220"
          cy="220"
          rx="164"
          ry="118"
          transform="rotate(-24 220 220)"
          stroke="var(--decorative-line)"
          strokeWidth="1"
          strokeDasharray="6 8"
          strokeOpacity="0.65"
        />
        <circle
          cx="220"
          cy="220"
          r="138"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.9"
          strokeDasharray="190 48 140 60"
        />
      </g>

      {/* Static astronomical crosshairs & partial inner arc */}
      <path
        d="M 220 56 L 220 82 M 220 358 L 220 384 M 56 220 L 82 220 M 358 220 L 384 220"
        stroke="var(--decorative-line-strong)"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <path
        d="M 118 164 A 116 116 0 0 1 324 168"
        stroke="var(--decorative-gold)"
        strokeWidth="1.1"
        strokeOpacity="0.45"
      />

      {/* Crescent moon detail in upper-right quadrant */}
      <path
        d="M 332 94 A 12 12 0 1 0 347 110 A 9.5 9.5 0 1 1 332 94 Z"
        fill="var(--decorative-gold)"
        fillOpacity="0.72"
      />

      {/* Orbiting golden star marker */}
      <g className="motion-orbit-body-a">
        <circle cx="220" cy="56" r="3.2" fill="var(--decorative-gold)" filter={`url(#${glowId})`} />
        <circle cx="220" cy="56" r="7" stroke="var(--decorative-gold)" strokeOpacity="0.32" />
      </g>

      {/* Four-point star & celestial nodes */}
      <path
        d="M 94 114 C 94.6 120 97.6 123 103.6 123.6 C 97.6 124.2 94.6 127.2 94 133.2 C 93.4 127.2 90.4 124.2 84.4 123.6 C 90.4 123 93.4 120 94 114 Z"
        fill="var(--decorative-gold)"
        fillOpacity="0.88"
        className="motion-twinkle-a"
      />
      <circle
        cx="350"
        cy="318"
        r="2.4"
        fill="var(--decorative-rose)"
        className="motion-twinkle-b"
      />
      <circle cx="114" cy="336" r="1.9" fill="var(--decorative-lavender)" fillOpacity="0.7" />
      <rect
        x="362"
        y="194"
        width="5.5"
        height="5.5"
        transform="rotate(45 364.75 196.75)"
        fill="var(--decorative-node)"
        fillOpacity="0.65"
      />
    </svg>
  );
}
