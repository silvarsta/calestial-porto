import { useId } from "react";

interface ConstellationFragmentProps {
  readonly className?: string;
  readonly variant?: "primary" | "compact";
}

export function ConstellationFragment({
  className = "",
  variant = "primary",
}: ConstellationFragmentProps) {
  const gradientMain = useId();
  const gradientFade = useId();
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
        <linearGradient id={gradientMain} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--decorative-line-soft)" />
          <stop offset="48%" stopColor="var(--decorative-line)" />
          <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={gradientFade} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--decorative-line)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--decorative-line-soft)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {isCompact ? (
        <>
          <path
            d="M16 128L82 64L146 96L222 26"
            stroke={`url(#${gradientMain})`}
            strokeWidth="1.25"
          />
          <path
            d="M82 64L126 18"
            stroke="var(--decorative-line)"
            strokeWidth="0.95"
            strokeDasharray="3 4"
          />
          <path d="M146 96L188 134" stroke={`url(#${gradientFade})`} strokeWidth="0.85" />
          <path
            d="M82 54L85.5 64L96 64L85.5 68L82 78L78.5 68L68 64L78.5 64Z"
            fill="var(--decorative-node)"
          />
          <path
            d="M222 17L224.8 26L234 26L224.8 29L222 38L219.2 29L210 26L219.2 26Z"
            fill="var(--primary)"
            fillOpacity="0.8"
          />
          <rect
            x="143"
            y="93"
            width="6"
            height="6"
            transform="rotate(45 146 96)"
            fill="var(--secondary)"
            fillOpacity="0.9"
          />
          <circle cx="16" cy="128" r="2.2" fill="var(--decorative-node)" />
          <circle cx="126" cy="18" r="1.9" fill="var(--secondary)" fillOpacity="0.8" />
          <circle cx="48" cy="40" r="1.3" fill="var(--decorative-dust)" />
          <circle cx="196" cy="76" r="1.2" fill="var(--decorative-dust)" />
        </>
      ) : (
        <>
          <path
            d="M14 234L92 162L172 198L266 108L352 142L404 42"
            stroke={`url(#${gradientMain})`}
            strokeWidth="1.3"
          />
          <path d="M92 162L152 68L266 108" stroke="var(--decorative-line)" strokeWidth="0.95" />
          <path
            d="M266 108L314 34"
            stroke="var(--decorative-line)"
            strokeWidth="0.9"
            strokeDasharray="3 5"
          />
          <path
            d="M172 198L216 258"
            stroke={`url(#${gradientFade})`}
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />
          <path d="M152 68L78 36" stroke={`url(#${gradientFade})`} strokeWidth="0.8" />

          <path
            d="M266 88L269.6 104.4L286 108L269.6 111.6L266 128L262.4 111.6L246 108L262.4 104.4Z"
            fill="var(--decorative-node)"
          />
          <path
            d="M152 57L154.6 65.4L163 68L154.6 70.6L152 79L149.4 70.6L141 68L149.4 65.4Z"
            fill="var(--primary)"
            fillOpacity="0.85"
          />
          <rect
            x="87"
            y="157"
            width="10"
            height="10"
            transform="rotate(45 92 162)"
            fill="var(--secondary)"
            fillOpacity="0.9"
          />
          <rect
            x="348"
            y="138"
            width="7.5"
            height="7.5"
            transform="rotate(45 352 142)"
            fill="var(--decorative-node)"
          />
          <rect
            x="400"
            y="38"
            width="8.5"
            height="8.5"
            transform="rotate(45 404 42)"
            fill="var(--primary)"
            fillOpacity="0.78"
          />
          <circle cx="14" cy="234" r="2.4" fill="var(--secondary)" fillOpacity="0.8" />
          <circle cx="172" cy="198" r="2.7" fill="var(--decorative-node)" fillOpacity="0.9" />
          <circle cx="216" cy="258" r="1.9" fill="var(--primary)" fillOpacity="0.65" />
          <circle cx="314" cy="34" r="2.2" fill="var(--decorative-node)" fillOpacity="0.85" />
          <circle cx="78" cy="36" r="1.7" fill="var(--secondary)" fillOpacity="0.65" />
          <circle cx="58" cy="108" r="1.4" fill="var(--decorative-dust)" />
          <circle cx="214" cy="72" r="1.2" fill="var(--decorative-dust)" />
          <circle cx="308" cy="184" r="1.5" fill="var(--decorative-dust)" />
          <circle cx="384" cy="192" r="1.3" fill="var(--decorative-dust)" />
          <circle cx="122" cy="226" r="1.1" fill="var(--decorative-dust)" />
        </>
      )}
    </svg>
  );
}
