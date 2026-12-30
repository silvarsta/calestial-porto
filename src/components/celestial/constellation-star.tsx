import type { ConstellationStar } from "./constellation-geometry";

function toneColor(tone: ConstellationStar["tone"]): string {
  switch (tone) {
    case "gold":
      return "var(--decorative-node)";
    case "primary":
      return "var(--decorative-node-accent)";
    case "secondary":
      return "var(--secondary)";
    case "dust":
      return "var(--decorative-dust)";
  }
}

function twinkleClass(twinkle?: ConstellationStar["twinkle"]): string {
  if (twinkle === "a") return "motion-twinkle-a";
  if (twinkle === "b") return "motion-twinkle-b";
  if (twinkle === "c") return "motion-twinkle-c";
  return "";
}

interface StarGlyphProps {
  readonly star: ConstellationStar;
  readonly glowFilterId: string;
}

export function StarGlyph({ star, glowFilterId }: StarGlyphProps) {
  const fill = toneColor(star.tone);
  const anim = twinkleClass(star.twinkle);
  const { x, y, size } = star;
  const r = size / 2;
  const inner = r * 0.24;

  return (
    <g
      data-star-id={star.id}
      data-star-x={x}
      data-star-y={y}
      data-star-anchor={star.anchor ? "1" : "0"}
      data-star-project={star.projectId ?? ""}
      className="transition-opacity duration-300"
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
    >
      {star.kind === "signature-8pt" ? (
        <g className={anim} filter={`url(#${glowFilterId})`}>
          <path
            d={`M ${x} ${y - r} L ${x + inner} ${y - inner} L ${x + r} ${y} L ${x + inner} ${y + inner} L ${x} ${y + r} L ${x - inner} ${y + inner} L ${x - r} ${y} L ${x - inner} ${y - inner} Z`}
            fill={fill}
          />
          <path
            d={`M ${x - r * 0.56} ${y - r * 0.56} L ${x} ${y - inner * 0.8} L ${x + r * 0.56} ${y - r * 0.56} L ${x + inner * 0.8} ${y} L ${x + r * 0.56} ${y + r * 0.56} L ${x} ${y + inner * 0.8} L ${x - r * 0.56} ${y + r * 0.56} L ${x - inner * 0.8} ${y} Z`}
            fill={fill}
            opacity="0.62"
          />
        </g>
      ) : star.kind === "four-point" ? (
        <path
          className={anim}
          d={`M ${x} ${y - r} L ${x + inner} ${y - inner} L ${x + r} ${y} L ${x + inner} ${y + inner} L ${x} ${y + r} L ${x - inner} ${y + inner} L ${x - r} ${y} L ${x - inner} ${y - inner} Z`}
          fill={fill}
        />
      ) : star.kind === "diamond" ? (
        <rect
          className={anim}
          x={x - r}
          y={y - r}
          width={size}
          height={size}
          transform={`rotate(45 ${x} ${y})`}
          fill={fill}
        />
      ) : star.kind === "hollow-diamond" ? (
        <rect
          className={anim}
          x={x - r}
          y={y - r}
          width={size}
          height={size}
          transform={`rotate(45 ${x} ${y})`}
          fill="var(--background)"
          stroke={fill}
          strokeWidth="1.35"
        />
      ) : (
        <circle
          className={anim}
          cx={x}
          cy={y}
          r={r}
          fill={fill}
          opacity={star.kind === "distant" ? 0.72 : 0.9}
        />
      )}
    </g>
  );
}
