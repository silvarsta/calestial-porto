interface StarIconProps {
  readonly size?: number;
  readonly className?: string;
}

export function FourPointStar({ size = 16, className = "" }: StarIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 1.5C12.7 7.8 16.2 11.3 22.5 12C16.2 12.7 12.7 16.2 12 22.5C11.3 16.2 7.8 12.7 1.5 12C7.8 11.3 11.3 7.8 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function EightPointStar({ size = 20, className = "" }: StarIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 1L13.6 9.2L23 12L13.6 14.8L12 23L10.4 14.8L1 12L10.4 9.2L12 1Z"
        fill="currentColor"
      />
      <path
        d="M5.2 5.2L11.2 10.6L18.8 5.2L13.4 11.2L18.8 18.8L12.8 13.4L5.2 18.8L10.6 12.8L5.2 5.2Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function CelestialDivider({ className = "" }: { readonly className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`.trim()}>
      <div className="h-px flex-1 bg-gradient-to-r from-[var(--border)] via-[var(--decorative-line)] to-transparent" />
      <FourPointStar size={11} className="shrink-0 text-[var(--decorative-gold)] opacity-75" />
      <div className="h-px w-12 bg-gradient-to-r from-[var(--decorative-line)] to-transparent" />
    </div>
  );
}

interface AmbientGlowProps {
  readonly className?: string;
  readonly tone?: "rose" | "lavender" | "gold";
}

export function AmbientGlow({ className = "", tone = "rose" }: AmbientGlowProps) {
  const gradient =
    tone === "gold"
      ? "radial-gradient(circle, var(--aurora-tertiary) 0%, transparent 70%)"
      : tone === "lavender"
        ? "radial-gradient(circle, var(--aurora-primary) 0%, transparent 70%)"
        : "radial-gradient(circle, var(--aurora-secondary) 0%, transparent 70%)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none motion-glow-breathe ${className}`.trim()}
      style={{ background: gradient }}
    />
  );
}
