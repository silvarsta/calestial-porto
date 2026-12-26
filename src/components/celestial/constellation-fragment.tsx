import { useId } from "react";

interface ConstellationFragmentProps {
  readonly className?: string;
  readonly variant?: "primary" | "compact";
}

export function ConstellationFragment({
  className = "",
  variant = "primary",
}: ConstellationFragmentProps) {
  const gradientId = useId();
  const isCompact = variant === "compact";

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={isCompact ? "0 0 240 160" : "0 0 420 280"}
      fill="none"
      className={`pointer-events-none select-none overflow-visible ${className}`.trim()}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--decorative-lavender)" stopOpacity="0.18" />
          <stop offset="52%" stopColor="var(--decorative-line)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {isCompact ? (
        <>
          <path d="M22 126L86 68L148 92L218 28" stroke={`url(#${gradientId})`} strokeWidth="1.2" />
          <path
            d="M86 68L130 24"
            stroke="var(--decorative-line)"
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />
          <path
            d="M86 58L90 68L100 68L90 72L86 82L82 72L72 68L82 68Z"
            fill="var(--decorative-node)"
          />
          <path
            d="M218 19L221 28L230 28L221 31L218 40L215 31L206 28L215 28Z"
            fill="var(--primary)"
            fillOpacity="0.72"
          />
          <rect
            x="145"
            y="89"
            width="6"
            height="6"
            transform="rotate(45 148 92)"
            fill="var(--secondary)"
            fillOpacity="0.8"
          />
          <circle cx="22" cy="126" r="2.2" fill="var(--decorative-gold)" />
          <circle cx="130" cy="24" r="1.8" fill="var(--secondary)" fillOpacity="0.7" />
        </>
      ) : (
        <>
          <path
            d="M18 228L96 164L174 196L262 112L346 138L398 44"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.25"
          />
          <path
            d="M96 164L154 74L262 112"
            stroke="var(--decorative-line)"
            strokeWidth="0.9"
            strokeOpacity="0.72"
          />
          <path
            d="M262 112L308 38"
            stroke="var(--decorative-line)"
            strokeWidth="0.8"
            strokeDasharray="3 5"
          />
          <path
            d="M174 196L212 252"
            stroke="var(--decorative-line)"
            strokeWidth="0.8"
            strokeDasharray="2 4"
          />

          {/* Elongated primary sparkle */}
          <path
            d="M262 94L265.5 108.5L280 112L265.5 115.5L262 130L258.5 115.5L244 112L258.5 108.5Z"
            fill="var(--decorative-node)"
          />
          {/* Secondary sparkle */}
          <path
            d="M154 64L156.5 71.5L164 74L156.5 76.5L154 84L151.5 76.5L144 74L151.5 71.5Z"
            fill="var(--primary)"
            fillOpacity="0.75"
          />
          {/* Diamond nodes */}
          <rect
            x="91"
            y="159"
            width="9"
            height="9"
            transform="rotate(45 96 164)"
            fill="var(--secondary)"
            fillOpacity="0.85"
          />
          <rect
            x="342"
            y="134"
            width="7"
            height="7"
            transform="rotate(45 346 138)"
            fill="var(--decorative-node)"
          />
          <rect
            x="394"
            y="40"
            width="8"
            height="8"
            transform="rotate(45 398 44)"
            fill="var(--primary)"
            fillOpacity="0.7"
          />
          {/* Small celestial dust points */}
          <circle cx="18" cy="228" r="2.2" fill="var(--secondary)" fillOpacity="0.65" />
          <circle cx="174" cy="196" r="2.5" fill="var(--decorative-gold)" fillOpacity="0.85" />
          <circle cx="212" cy="252" r="1.8" fill="var(--primary)" fillOpacity="0.55" />
          <circle cx="308" cy="38" r="2" fill="var(--decorative-gold)" fillOpacity="0.75" />
          <circle cx="62" cy="96" r="1.4" fill="var(--secondary)" fillOpacity="0.5" />
          <circle cx="378" cy="184" r="1.5" fill="var(--decorative-gold)" fillOpacity="0.55" />
        </>
      )}
    </svg>
  );
}
