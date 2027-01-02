export interface TelescopeStarNode {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly tier: "signature" | "primary" | "secondary" | "micro";
  readonly twinkle?: "a" | "b" | "c";
}

export interface ObservationRaySpec {
  readonly id: string;
  readonly d: string;
  readonly targetNodeIndex: number;
  readonly duration: number;
  readonly offset: number;
  readonly tone: "gold" | "rose" | "lavender";
}

export const TELESCOPE_PIVOT = { x: 216, y: 186 } as const;
export const TELESCOPE_BASE_ANGLE = -28;
export const LENS_GLOBAL_ORIGIN = { x: 348, y: 116 } as const;

// 12-node custom asymmetric constellation cluster positioned along the telescope's line of sight
export const TELESCOPE_CONSTELLATION_NODES: readonly TelescopeStarNode[] = [
  { id: "c0", x: 392, y: 84, r: 2.8, tier: "primary", twinkle: "a" },
  { id: "c1", x: 428, y: 54, r: 3.6, tier: "signature", twinkle: "b" },
  { id: "c2", x: 468, y: 40, r: 2.4, tier: "primary", twinkle: "c" },
  { id: "c3", x: 510, y: 60, r: 3.2, tier: "signature", twinkle: "a" },
  { id: "c4", x: 486, y: 98, r: 2.6, tier: "primary", twinkle: "b" },
  { id: "c5", x: 444, y: 114, r: 2.2, tier: "secondary" },
  { id: "c6", x: 410, y: 138, r: 2.0, tier: "secondary", twinkle: "c" },
  { id: "c7", x: 472, y: 146, r: 2.4, tier: "primary", twinkle: "a" },
  { id: "c8", x: 526, y: 116, r: 1.9, tier: "secondary", twinkle: "b" },
  { id: "c9", x: 374, y: 48, r: 1.7, tier: "micro", twinkle: "c" },
  { id: "c10", x: 448, y: 78, r: 1.9, tier: "micro" },
  { id: "c11", x: 516, y: 162, r: 1.7, tier: "micro", twinkle: "a" },
];

export const TELESCOPE_CONSTELLATION_EDGES: readonly (readonly [number, number])[] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 0],
  [1, 10],
  [10, 4],
  [5, 6],
  [5, 7],
  [4, 8],
  [7, 11],
  [0, 9],
];

// Delicate optical sightlines connecting the objective lens toward featured constellation stars
export const OBSERVATION_RAYS: readonly ObservationRaySpec[] = [
  {
    id: "ray-alpha",
    d: "M 352 114 Q 388 86 428 54",
    targetNodeIndex: 1,
    duration: 5.8,
    offset: 0.08,
    tone: "gold",
  },
  {
    id: "ray-beta",
    d: "M 354 118 Q 422 92 510 60",
    targetNodeIndex: 3,
    duration: 7.4,
    offset: 0.42,
    tone: "rose",
  },
  {
    id: "ray-gamma",
    d: "M 352 122 Q 412 132 472 146",
    targetNodeIndex: 7,
    duration: 6.6,
    offset: 0.72,
    tone: "lavender",
  },
];

// Ambient distant stars & stardust across the upper observatory sky
export const OBSERVATORY_STARDUST: readonly {
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly tone: "gold" | "rose" | "lavender";
  readonly twinkle?: "a" | "b" | "c";
}[] = [
  { x: 64, y: 74, r: 1.4, tone: "gold", twinkle: "a" },
  { x: 118, y: 42, r: 1.1, tone: "lavender" },
  { x: 184, y: 58, r: 1.5, tone: "rose", twinkle: "b" },
  { x: 256, y: 34, r: 1.2, tone: "gold" },
  { x: 318, y: 62, r: 1.4, tone: "lavender", twinkle: "c" },
  { x: 342, y: 24, r: 1.1, tone: "gold" },
  { x: 540, y: 32, r: 1.4, tone: "rose", twinkle: "b" },
  { x: 544, y: 88, r: 1.1, tone: "gold" },
  { x: 372, y: 174, r: 1.2, tone: "lavender", twinkle: "a" },
  { x: 432, y: 182, r: 1.3, tone: "gold" },
  { x: 502, y: 192, r: 1.0, tone: "rose" },
  { x: 88, y: 154, r: 1.1, tone: "lavender" },
  { x: 136, y: 116, r: 1.3, tone: "gold", twinkle: "c" },
  { x: 46, y: 224, r: 1.2, tone: "rose" },
  { x: 394, y: 24, r: 1.0, tone: "gold" },
];
