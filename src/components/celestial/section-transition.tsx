type TransitionVariant =
  | "hero-to-work"
  | "work-to-about"
  | "about-to-skills"
  | "skills-to-experience"
  | "experience-to-research"
  | "research-to-contact";

interface SectionTransitionProps {
  readonly variant: TransitionVariant;
}

export function SectionTransition({ variant }: SectionTransitionProps) {
  if (variant === "hero-to-work") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto h-10 max-w-[var(--container-max)] overflow-hidden px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]"
      >
        <svg viewBox="0 0 1200 48" fill="none" className="h-full w-full">
          <path
            d="M 860 4 Q 980 34 1140 24"
            stroke="var(--decorative-line)"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <circle cx="980" cy="22" r="2" fill="var(--decorative-gold)" fillOpacity="0.7" />
        </svg>
      </div>
    );
  }

  if (variant === "work-to-about") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto h-12 max-w-[var(--container-max)] overflow-hidden px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]"
      >
        <svg viewBox="0 0 1200 48" fill="none" className="h-full w-full">
          <path
            d="M 40 26 Q 210 6 380 30"
            stroke="var(--decorative-line-soft)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="148" cy="18" r="2.2" fill="var(--decorative-gold)" fillOpacity="0.75" />
          <circle cx="212" cy="15" r="1.4" fill="var(--decorative-rose)" fillOpacity="0.7" />
          <circle cx="268" cy="22" r="1.6" fill="var(--decorative-lavender)" fillOpacity="0.65" />
        </svg>
      </div>
    );
  }

  if (variant === "about-to-skills") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto h-12 max-w-[var(--container-max)] overflow-hidden px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]"
      >
        <svg viewBox="0 0 1200 48" fill="none" className="h-full w-full">
          <path
            d="M 740 8 A 260 120 0 0 1 1120 42"
            stroke="var(--decorative-line)"
            strokeWidth="0.95"
            strokeOpacity="0.5"
          />
          <rect
            x="928"
            y="18"
            width="5"
            height="5"
            transform="rotate(45 930.5 20.5)"
            fill="var(--decorative-gold)"
            fillOpacity="0.72"
          />
        </svg>
      </div>
    );
  }

  if (variant === "skills-to-experience") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto h-12 max-w-[var(--container-max)] overflow-hidden px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]"
      >
        <svg viewBox="0 0 1200 48" fill="none" className="h-full w-full">
          <circle cx="24" cy="8" r="1.5" fill="var(--decorative-gold)" fillOpacity="0.55" />
          <circle cx="24" cy="22" r="1.8" fill="var(--decorative-gold)" fillOpacity="0.72" />
          <circle cx="24" cy="38" r="2.2" fill="var(--decorative-gold)" fillOpacity="0.9" />
          <line
            x1="24"
            y1="8"
            x2="24"
            y2="46"
            stroke="var(--decorative-line)"
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />
        </svg>
      </div>
    );
  }

  if (variant === "experience-to-research") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto h-12 max-w-[var(--container-max)] overflow-hidden px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]"
      >
        <svg viewBox="0 0 1200 48" fill="none" className="h-full w-full">
          <circle cx="96" cy="24" r="1.4" fill="var(--decorative-lavender)" fillOpacity="0.6" />
          <circle cx="142" cy="14" r="1.8" fill="var(--decorative-gold)" fillOpacity="0.65" />
          <circle cx="1050" cy="18" r="2" fill="var(--decorative-gold)" fillOpacity="0.75" />
          <circle cx="1098" cy="30" r="1.5" fill="var(--decorative-rose)" fillOpacity="0.68" />
          <circle cx="1142" cy="16" r="1.3" fill="var(--decorative-lavender)" fillOpacity="0.6" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-12 w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 60% 100% at 50% 100%, var(--aurora-primary) 0%, transparent 72%)",
      }}
    />
  );
}
