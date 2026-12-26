interface AuroraBackgroundProps {
  readonly className?: string;
}

export function AuroraBackground({ className = "" }: AuroraBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`.trim()}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(62% 52% at 14% 16%, var(--aurora-primary) 0%, transparent 72%)",
            "radial-gradient(56% 48% at 86% 24%, var(--aurora-secondary) 0%, transparent 70%)",
            "radial-gradient(64% 44% at 62% 84%, var(--aurora-tertiary) 0%, transparent 74%)",
          ].join(", "),
        }}
      />
    </div>
  );
}
