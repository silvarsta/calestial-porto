export type NodeTier = "primary" | "secondary" | "supporting";

export interface NodePosition {
  readonly x: number; // percentage 0..100 in 640x420 coordinate space
  readonly y: number;
  readonly tier: NodeTier;
}

// Curated deterministic coordinates separated from semantic relationships
export const CATEGORY_POSITIONS: Record<string, Record<string, NodePosition>> = {
  // Frontend: balanced centered silhouette with JavaScript as core anchor
  frontend: {
    react: { x: 23, y: 27, tier: "secondary" },
    typescript: { x: 54, y: 22, tier: "primary" },
    angular: { x: 79, y: 32, tier: "secondary" },
    javascript: { x: 42, y: 51, tier: "primary" },
    "html-css": { x: 28, y: 76, tier: "secondary" },
    tailwind: { x: 72, y: 73, tier: "supporting" },
  },

  // Backend: structured orbital network anchored by Laravel
  backend: {
    php: { x: 24, y: 34, tier: "secondary" },
    laravel: { x: 50, y: 48, tier: "primary" },
    mysql: { x: 76, y: 28, tier: "secondary" },
    "rest-api": { x: 74, y: 72, tier: "supporting" },
  },

  // AI & Machine Learning: neural-inspired constellation anchored by Python
  "ai-ml": {
    python: { x: 26, y: 50, tier: "primary" },
    tensorflow: { x: 54, y: 24, tier: "secondary" },
    tfjs: { x: 80, y: 30, tier: "supporting" },
    nlp: { x: 64, y: 56, tier: "primary" },
    sklearn: { x: 48, y: 78, tier: "supporting" },
  },

  // Data & Development Tools: balanced satellite constellation with independent stars
  tools: {
    git: { x: 24, y: 30, tier: "secondary" },
    gcp: { x: 50, y: 24, tier: "supporting" },
    "pandas-numpy": { x: 32, y: 68, tier: "primary" },
    jupyter: { x: 60, y: 72, tier: "secondary" },
    figma: { x: 78, y: 34, tier: "supporting" },
    "cpp-java": { x: 80, y: 68, tier: "supporting" },
  },
};

// Exact orb visual radius in 640x420 SVG coordinate space (matches HTML orb diameter proportionally)
export const NODE_SVG_RADIUS: Record<NodeTier, number> = {
  primary: 34,
  secondary: 28,
  supporting: 24,
};

export function getProjectOrbitPositions(
  skillIds: readonly string[]
): readonly { readonly skillId: string; readonly x: number; readonly y: number }[] {
  const count = skillIds.length;
  if (count === 0) return [];
  const startAngle = -Math.PI / 2 - (count % 2 === 0 ? Math.PI / count : 0);

  return skillIds.map((skillId, idx) => {
    const angle = startAngle + (idx * 2 * Math.PI) / count;
    const rx = count <= 3 ? 30 : 33;
    const ry = count <= 3 ? 29 : 31;
    return {
      skillId,
      x: Number((50 + Math.cos(angle) * rx).toFixed(2)),
      y: Number((48 + Math.sin(angle) * ry).toFixed(2)),
    };
  });
}

// Builds a gently curved quadratic path that terminates cleanly at both orb boundaries
export function buildEdgePath(
  x1: number,
  y1: number,
  r1: number,
  x2: number,
  y2: number,
  r2: number,
  curveSign = 1
): { readonly d: string; readonly midX: number; readonly midY: number } | null {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist <= r1 + r2 + 6) return null;

  const ux = dx / dist;
  const uy = dy / dist;

  // Offset start & end points along the node-to-node vector to touch the outer orb rim
  const sx = x1 + ux * (r1 + 4);
  const sy = y1 + uy * (r1 + 4);
  const ex = x2 - ux * (r2 + 4);
  const ey = y2 - uy * (r2 + 4);

  const bend = Math.min(18, dist * 0.075) * curveSign;
  const cx = (sx + ex) / 2 - uy * bend;
  const cy = (sy + ey) / 2 + ux * bend;

  const midX = 0.25 * sx + 0.5 * cx + 0.25 * ex;
  const midY = 0.25 * sy + 0.5 * cy + 0.25 * ey;

  return {
    d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    midX,
    midY,
  };
}
