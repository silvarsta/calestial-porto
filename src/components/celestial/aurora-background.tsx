interface AuroraBackgroundProps {
  readonly className?: string;
  readonly fade?: "both" | "bottom" | "top";
}

const MASK_BY_FADE: Record<NonNullable<AuroraBackgroundProps["fade"]>, string> = {
  both: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
  bottom: "linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%)",
  top: "linear-gradient(to bottom, transparent 0%, #000 24%, #000 100%)",
};

export function AuroraBackground({ className = "", fade = "both" }: AuroraBackgroundProps) {
  const mask = MASK_BY_FADE[fade];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`.trim()}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(62% 52% at 14% 22%, var(--aurora-primary) 0%, transparent 72%)",
            "radial-gradient(56% 48% at 86% 28%, var(--aurora-secondary) 0%, transparent 70%)",
            "radial-gradient(64% 46% at 58% 78%, var(--aurora-tertiary) 0%, transparent 74%)",
          ].join(", "),
        }}
      />
    </div>
  );
}
