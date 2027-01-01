export interface CodexNode {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly tier: "primary" | "secondary" | "spark";
  readonly star?: boolean;
  readonly twinkle?: "a" | "b" | "c";
}

export interface EntityExtractionTrail {
  readonly id: string;
  readonly sourceX: number;
  readonly sourceY: number;
  readonly targetNodeIndex: number;
  readonly d: string;
  readonly tone: "rose" | "gold" | "lav";
  readonly duration: number;
  readonly offset: number;
}

export interface HighlightSegment {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly rotate: number;
  readonly tone: "rose" | "gold" | "lav";
}

// Central faceted diamond crystal coordinates
export const CRYSTAL_CENTER = { x: 242, y: 112 } as const;

// 15-node asymmetric branching neural constellation (irregular triangles & open celestial branches)
export const CONSTELLATION_NODES: readonly CodexNode[] = [
  { id: "n0", x: 174, y: 132, r: 4.1, tier: "primary", star: true },
  { id: "n1", x: 306, y: 126, r: 4.0, tier: "primary" },
  { id: "n2", x: 196, y: 72, r: 3.5, tier: "primary" },
  { id: "n3", x: 284, y: 66, r: 3.8, tier: "primary", star: true },
  { id: "n4", x: 222, y: 168, r: 3.4, tier: "primary" },
  { id: "n5", x: 132, y: 104, r: 2.7, tier: "secondary", twinkle: "a" },
  { id: "n6", x: 104, y: 138, r: 2.1, tier: "spark" },
  { id: "n7", x: 158, y: 52, r: 2.3, tier: "secondary", twinkle: "b" },
  { id: "n8", x: 248, y: 40, r: 2.6, tier: "secondary" },
  { id: "n9", x: 336, y: 54, r: 2.2, tier: "spark", twinkle: "c" },
  { id: "n10", x: 356, y: 102, r: 3.0, tier: "secondary", star: true },
  { id: "n11", x: 382, y: 134, r: 2.0, tier: "spark" },
  { id: "n12", x: 318, y: 168, r: 2.7, tier: "secondary", twinkle: "a" },
  { id: "n13", x: 146, y: 172, r: 2.4, tier: "secondary" },
  { id: "n14", x: 274, y: 162, r: 2.3, tier: "spark", twinkle: "b" },
];

// Edges connecting nodes to central crystal (-1) and forming asymmetric triangles & open branches
export const CONSTELLATION_EDGES: readonly (readonly [number, number])[] = [
  [-1, 0],
  [-1, 1],
  [-1, 2],
  [-1, 3],
  [-1, 4],
  [-1, 14],
  [0, 2],
  [0, 5],
  [0, 13],
  [5, 6],
  [5, 7],
  [2, 7],
  [2, 8],
  [3, 8],
  [3, 9],
  [3, 1],
  [1, 10],
  [10, 11],
  [10, 9],
  [1, 12],
  [12, 14],
  [4, 13],
  [4, 14],
];

// Highlighted legal-document entity segments positioned directly on the curved left & right pages
export const DOCUMENT_HIGHLIGHTS: readonly HighlightSegment[] = [
  { id: "h-left-1", x: 112, y: 263, width: 46, rotate: -5.5, tone: "rose" },
  { id: "h-left-2", x: 158, y: 294, width: 40, rotate: 4.5, tone: "gold" },
  { id: "h-right-1", x: 288, y: 267, width: 48, rotate: 5, tone: "lav" },
  { id: "h-right-2", x: 316, y: 298, width: 42, rotate: -4, tone: "rose" },
];

// Four luminous curved extraction trails originating strictly from the 4 highlighted document entities
export const EXTRACTION_TRAILS: readonly EntityExtractionTrail[] = [
  {
    id: "tr-0",
    sourceX: 135,
    sourceY: 266,
    targetNodeIndex: 0,
    d: "M 135 266 C 122 214 142 170 174 132",
    tone: "rose",
    duration: 3.6,
    offset: 0.04,
  },
  {
    id: "tr-1",
    sourceX: 178,
    sourceY: 297,
    targetNodeIndex: 4,
    d: "M 178 297 C 192 246 206 206 222 168",
    tone: "gold",
    duration: 4.2,
    offset: 0.34,
  },
  {
    id: "tr-2",
    sourceX: 312,
    sourceY: 270,
    targetNodeIndex: 1,
    d: "M 312 270 C 318 218 314 172 306 126",
    tone: "lav",
    duration: 3.9,
    offset: 0.62,
  },
  {
    id: "tr-3",
    sourceX: 337,
    sourceY: 301,
    targetNodeIndex: 12,
    d: "M 337 301 C 346 248 336 208 318 168",
    tone: "rose",
    duration: 4.5,
    offset: 0.84,
  },
];

// Distant micro-stars & stardust framing the upper atmosphere
export const DISTANT_DUST = [
  { x: 64, y: 84, r: 1.3, twinkle: "a" },
  { x: 96, y: 176, r: 1.1, twinkle: null },
  { x: 134, y: 34, r: 1.0, twinkle: null },
  { x: 296, y: 26, r: 1.2, twinkle: "b" },
  { x: 392, y: 66, r: 1.4, twinkle: "c" },
  { x: 422, y: 158, r: 1.2, twinkle: null },
  { x: 76, y: 224, r: 1.0, twinkle: "b" },
  { x: 408, y: 214, r: 1.1, twinkle: "a" },
] as const;

// Tilted elliptical orbit split into rear (occluded) and front halves around the crystal constellation
export const REAR_ORBIT_D = "M 64 118 A 178 48 0 0 1 420 118";
export const FRONT_ORBIT_D = "M 420 118 A 178 48 0 0 1 64 118";
