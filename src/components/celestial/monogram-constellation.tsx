import { useId } from "react";

interface MonogramConstellationProps {
  readonly className?: string;
}

/**
 * Custom star constellation forming the stylized initials "SO"
 * to close the vertical constellation journey in the Contact section.
 */
export function MonogramConstellation({ className = "" }: MonogramConstellationProps) {
  const gradId = useId();

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 360 170"
      fill="none"
      className={`pointer-events-none select-none overflow-visible ${className}`.trim()}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--decorative-line-strong)" />
          <stop offset="50%" stopColor="var(--decorative-line)" />
          <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Constellation path for "S" */}
      <path
        d="M 142 32 L 94 26 L 62 50 L 72 80 L 122 96 L 140 124 L 106 146 L 56 138"
        stroke={`url(#${gradId})`}
        strokeWidth="1.45"
      />
      {/* Connecting bridge line from S to O */}
      <path
        d="M 140 124 L 204 114"
        stroke="var(--decorative-line-soft)"
        strokeWidth="1.1"
        strokeDasharray="4 6"
      />
      {/* Constellation path for "O" */}
      <path
        d="M 248 28 L 296 40 L 318 82 L 302 128 L 254 146 L 210 126 L 198 78 L 214 42 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="1.45"
      />

      {/* Secondary starlight rays */}
      <path
        d="M 318 82 L 352 68"
        stroke="var(--decorative-line-soft)"
        strokeWidth="1"
        strokeDasharray="3 5"
      />

      {/* Star nodes for S */}
      {[
        [142, 32, 3.2],
        [94, 26, 2.4],
        [62, 50, 3.6],
        [72, 80, 2.6],
        [122, 96, 3.8],
        [140, 124, 3],
        [106, 146, 2.8],
        [56, 138, 2.4],
      ].map(([cx, cy, r], i) => (
        <circle
          key={`s-${i}`}
          cx={cx}
          cy={cy}
          r={r}
          fill={i === 2 || i === 4 ? "var(--decorative-node)" : "var(--secondary)"}
        />
      ))}

      {/* Star nodes for O */}
      {[
        [248, 28, 3.6],
        [296, 40, 2.6],
        [318, 82, 3.4],
        [302, 128, 2.6],
        [254, 146, 3.8],
        [210, 126, 2.6],
        [198, 78, 3.2],
        [214, 42, 2.4],
      ].map(([cx, cy, r], i) => (
        <circle
          key={`o-${i}`}
          cx={cx}
          cy={cy}
          r={r}
          fill={i === 0 || i === 4 ? "var(--decorative-node)" : "var(--primary)"}
        />
      ))}

      {/* Hero diamond accents */}
      <path
        d="M 122 86 L 125 93 L 132 96 L 125 99 L 122 106 L 119 99 L 112 96 L 119 93 Z"
        fill="var(--decorative-node)"
      />
      <path
        d="M 248 18 L 250.8 25.2 L 258 28 L 250.8 30.8 L 248 38 L 245.2 30.8 L 238 28 L 245.2 25.2 Z"
        fill="var(--decorative-node)"
      />
    </svg>
  );
}
