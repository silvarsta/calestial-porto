import { useId } from "react";

interface CrystalShardProps {
  readonly className?: string;
  readonly floating?: boolean;
}

export function CrystalShard({ className = "", floating = false }: CrystalShardProps) {
  const gradLeft = useId();
  const gradRight = useId();
  const gradTop = useId();
  const gradBlue = useId();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${floating ? "motion-float" : ""} ${className}`.trim()}
      style={{ filter: "var(--shadow-illustration)" }}
    >
      <svg viewBox="0 0 180 260" fill="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={gradLeft} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="var(--crystal-facet-4)" />
            <stop offset="50%" stopColor="var(--crystal-facet-1)" />
            <stop offset="100%" stopColor="var(--crystal-facet-3)" />
          </linearGradient>
          <linearGradient id={gradRight} x1="0%" y1="5%" x2="100%" y2="95%">
            <stop offset="0%" stopColor="var(--crystal-facet-2)" />
            <stop offset="55%" stopColor="var(--crystal-facet-3)" />
            <stop offset="100%" stopColor="var(--crystal-shadow)" />
          </linearGradient>
          <linearGradient id={gradTop} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--crystal-highlight)" />
            <stop offset="58%" stopColor="var(--crystal-facet-2)" />
            <stop offset="100%" stopColor="var(--crystal-facet-blue)" />
          </linearGradient>
          <linearGradient id={gradBlue} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--crystal-facet-blue)" />
            <stop offset="100%" stopColor="var(--crystal-facet-1)" />
          </linearGradient>
        </defs>

        <ellipse cx="96" cy="242" rx="38" ry="9" fill="var(--crystal-shadow)" opacity="0.58" />
        <polygon points="94,16 36,108 56,202 94,234" fill={`url(#${gradBlue})`} opacity="0.72" />
        <polygon points="94,16 52,114 94,158" fill={`url(#${gradTop})`} />
        <polygon points="52,114 58,202 94,234 94,158" fill={`url(#${gradLeft})`} />
        <polygon points="94,16 142,102 94,158" fill={`url(#${gradRight})`} opacity="0.94" />
        <polygon points="142,102 128,196 94,234 94,158" fill={`url(#${gradRight})`} />

        {/* Subtle inner specular refraction plane */}
        <polygon points="94,48 72,118 94,142" fill="var(--crystal-highlight)" opacity="0.34" />

        <path
          d="M94 16L94 234M52 114L94 158L142 102M36 108L52 114"
          stroke="var(--crystal-highlight)"
          strokeWidth="1.25"
          strokeOpacity="0.9"
        />

        <polygon
          points="94,16 142,102 128,196 94,234 58,202 52,114"
          fill="none"
          stroke="var(--crystal-edge)"
          strokeWidth="1.35"
        />

        <polygon
          points="146,162 162,188 150,214 138,190"
          fill={`url(#${gradBlue})`}
          stroke="var(--crystal-edge)"
          strokeWidth="1"
          opacity="0.9"
        />
      </svg>
    </div>
  );
}
