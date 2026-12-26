import { useId } from "react";

interface CrystalShardProps {
  readonly className?: string;
  readonly floating?: boolean;
}

export function CrystalShard({ className = "", floating = false }: CrystalShardProps) {
  const gradLeft = useId();
  const gradRight = useId();
  const gradTop = useId();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${floating ? "motion-float" : ""} ${className}`.trim()}
      style={{ filter: "var(--shadow-illustration)" }}
    >
      <svg viewBox="0 0 180 260" fill="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={gradLeft} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="var(--crystal-facet-4)" />
            <stop offset="55%" stopColor="var(--crystal-facet-1)" />
            <stop offset="100%" stopColor="var(--crystal-facet-3)" />
          </linearGradient>
          <linearGradient id={gradRight} x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="var(--crystal-facet-2)" />
            <stop offset="60%" stopColor="var(--crystal-facet-3)" />
            <stop offset="100%" stopColor="var(--crystal-shadow)" />
          </linearGradient>
          <linearGradient id={gradTop} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--crystal-highlight)" />
            <stop offset="100%" stopColor="var(--crystal-facet-2)" />
          </linearGradient>
        </defs>

        {/* Directional base shadow plane */}
        <ellipse cx="96" cy="242" rx="34" ry="8" fill="var(--crystal-shadow)" opacity="0.5" />

        {/* Back-left dark facet for 2.5D thickness */}
        <polygon points="94,16 38,108 58,202 94,234" fill="var(--crystal-facet-3)" opacity="0.65" />

        {/* Front-left primary lit facet */}
        <polygon points="94,16 52,114 94,158" fill={`url(#${gradTop})`} />

        {/* Lower-left bevel facet */}
        <polygon points="52,114 58,202 94,234 94,158" fill={`url(#${gradLeft})`} />

        {/* Upper-right iridescent facet */}
        <polygon points="94,16 142,102 94,158" fill={`url(#${gradRight})`} opacity="0.92" />

        {/* Lower-right shaded facet */}
        <polygon points="142,102 128,196 94,234 94,158" fill={`url(#${gradRight})`} />

        {/* Crisp inner ridge highlight */}
        <path
          d="M94 16L94 234M52 114L94 158L142 102"
          stroke="var(--crystal-highlight)"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />

        {/* Subtle champagne outer edge */}
        <polygon
          points="94,16 142,102 128,196 94,234 58,202 52,114"
          fill="none"
          stroke="var(--crystal-edge)"
          strokeWidth="1.25"
        />

        {/* Small secondary shard accent */}
        <polygon
          points="146,162 162,188 150,214 138,190"
          fill={`url(#${gradLeft})`}
          stroke="var(--crystal-edge)"
          strokeWidth="0.9"
          opacity="0.82"
        />
      </svg>
    </div>
  );
}
