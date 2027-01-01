import { useId } from "react";

interface ConstellationOrnamentsProps {
  readonly mode: "technology" | "project";
  readonly categoryId: string;
}

const MEASUREMENT_TICKS = Array.from({ length: 11 }, (_, idx) => -30 + idx * 6);

export function ConstellationOrnaments({ mode, categoryId }: ConstellationOrnamentsProps) {
  const primaryOrbitFade = useId();
  const secondaryArcFade = useId();
  const starGlow = useId();

  const tilt =
    mode === "project"
      ? 0
      : categoryId === "backend"
        ? 12
        : categoryId === "ai-ml"
          ? -18
          : categoryId === "tools"
            ? 20
            : -12;

  return (
    <g aria-hidden="true" className="pointer-events-none">
      <defs>
        <linearGradient id={primaryOrbitFade} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--decorative-lavender)" stopOpacity="0.04" />
          <stop offset="30%" stopColor="var(--decorative-line-soft)" stopOpacity="0.44" />
          <stop offset="72%" stopColor="var(--decorative-gold)" stopOpacity="0.34" />
          <stop offset="100%" stopColor="var(--decorative-rose)" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={secondaryArcFade} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.42" />
          <stop offset="55%" stopColor="var(--decorative-line-soft)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--decorative-lavender)" stopOpacity="0" />
        </linearGradient>
        <filter id={starGlow} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Primary Orbit: single refined tilted ellipse framing the whole constellation */}
      <g transform={`rotate(${tilt} 320 210)`} className="transition-transform duration-700">
        <ellipse
          cx="320"
          cy="210"
          rx="282"
          ry="164"
          stroke={`url(#${primaryOrbitFade})`}
          strokeWidth="0.9"
          fill="none"
        />
      </g>

      {/* Secondary Partial Arc with fine dotted detail & subtle measurement ticks (never cuts center) */}
      <g className="hidden sm:block">
        <path
          d="M 118 74 A 248 248 0 0 1 522 74"
          stroke={`url(#${secondaryArcFade})`}
          strokeWidth="0.8"
          strokeDasharray="3 6"
          fill="none"
        />
        {MEASUREMENT_TICKS.map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const isMajor = deg % 18 === 0;
          const r1 = isMajor ? 210 : 214;
          const r2 = 219;
          return (
            <line
              key={deg}
              x1={(320 + Math.cos(rad) * r1).toFixed(1)}
              y1={(264 + Math.sin(rad) * r1).toFixed(1)}
              x2={(320 + Math.cos(rad) * r2).toFixed(1)}
              y2={(264 + Math.sin(rad) * r2).toFixed(1)}
              stroke="var(--decorative-gold)"
              strokeWidth={isMajor ? "0.85" : "0.55"}
              strokeOpacity={isMajor ? "0.38" : "0.2"}
            />
          );
        })}
      </g>

      {/* Single calm moving star marker on outer orbit */}
      <g className="motion-orbit-body-b hidden sm:block">
        <circle
          cx="320"
          cy="46"
          r="2.1"
          fill="var(--decorative-gold)"
          filter={`url(#${starGlow})`}
        />
        <circle cx="320" cy="46" r="5" stroke="var(--decorative-gold)" strokeOpacity="0.25" />
      </g>

      {/* Restrained astronomical accents at outer negative space */}
      <rect
        x="68"
        y="354"
        width="4"
        height="4"
        transform="rotate(45 70 356)"
        fill="var(--decorative-gold)"
        fillOpacity="0.48"
      />
      <circle
        cx="576"
        cy="352"
        r="1.4"
        fill="var(--decorative-rose)"
        className="motion-twinkle-b"
      />
      <circle
        cx="88"
        cy="72"
        r="1.3"
        fill="var(--decorative-lavender)"
        className="motion-twinkle-a"
      />

      {/* Signature eight-point champagne star at upper-right negative space */}
      <g className="motion-twinkle-c">
        <path
          d="M 584 54 L 585.5 61.5 L 593 63 L 585.5 64.5 L 584 72 L 582.5 64.5 L 575 63 L 582.5 61.5 Z"
          fill="var(--decorative-gold)"
          filter={`url(#${starGlow})`}
        />
        <circle cx="600" cy="49" r="1.2" fill="var(--decorative-gold)" fillOpacity="0.6" />
        <circle cx="568" cy="76" r="1" fill="var(--decorative-rose)" fillOpacity="0.55" />
      </g>
    </g>
  );
}
