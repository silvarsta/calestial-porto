"use client";

import { useEffect, useId, useRef } from "react";

interface CelestialCodexProps {
  readonly className?: string;
}

// Three ascending curved entity-extraction paths from highlighted book lines to constellation nodes
const EXTRACTION_PATHS = [
  { id: "ext-1", d: "M 134 252 C 118 202 132 162 166 124", dur: 3.4, offset: 0.08 },
  { id: "ext-2", d: "M 178 278 C 194 218 214 176 230 108", dur: 4.1, offset: 0.42 },
  { id: "ext-3", d: "M 326 258 C 340 206 324 162 296 122", dur: 3.7, offset: 0.74 },
] as const;

// Structured 11-node Knowledge Constellation hovering above the open codex
const GRAPH_NODES = [
  { id: "core", x: 230, y: 108, r: 6.2, tier: "core" },
  { id: "n1", x: 166, y: 124, r: 4.2, tier: "primary" },
  { id: "n2", x: 296, y: 122, r: 4.2, tier: "primary" },
  { id: "n3", x: 196, y: 66, r: 3.8, tier: "primary" },
  { id: "n4", x: 266, y: 64, r: 3.8, tier: "primary" },
  { id: "n5", x: 124, y: 98, r: 2.8, tier: "secondary" },
  { id: "n6", x: 338, y: 96, r: 2.8, tier: "secondary" },
  { id: "n7", x: 162, y: 168, r: 2.6, tier: "secondary" },
  { id: "n8", x: 298, y: 166, r: 2.6, tier: "secondary" },
  { id: "n9", x: 230, y: 46, r: 3.0, tier: "secondary" },
  { id: "n10", x: 230, y: 158, r: 2.9, tier: "secondary" },
] as const;

const GRAPH_EDGES: readonly (readonly [number, number])[] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 10],
  [1, 3],
  [1, 5],
  [1, 7],
  [2, 4],
  [2, 6],
  [2, 8],
  [3, 9],
  [4, 9],
  [7, 10],
  [8, 10],
];

const CONSTELLATION_ORBIT_D = "M 66 110 A 164 46 0 1 1 394 110 A 164 46 0 1 1 66 110";

export function CelestialCodex({ className = "" }: CelestialCodexProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<SVGPathElement>(null);
  const orbiterRef = useRef<SVGGElement>(null);
  const extPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const extDotRefs = useRef<(SVGCircleElement | null)[]>([]);

  const auraGrad = useId();
  const coverGrad = useId();
  const pageLeftGrad = useId();
  const pageRightGrad = useId();
  const goldGrad = useId();
  const orbitGrad = useId();
  const glowId = useId();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const place = (elapsed: number) => {
      // Independent orbiting champagne star above the codex (28s cycle)
      if (orbitRef.current && orbiterRef.current) {
        const len = orbitRef.current.getTotalLength();
        if (len > 40) {
          const t = (0.18 + elapsed / 28) % 1;
          const pt = orbitRef.current.getPointAtLength(t * len);
          orbiterRef.current.setAttribute(
            "transform",
            `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`
          );
        }
      }

      // 3 ascending entity-extraction light points moving from highlighted text to graph nodes
      for (let i = 0; i < EXTRACTION_PATHS.length; i++) {
        const path = extPathRefs.current[i];
        const dot = extDotRefs.current[i];
        const spec = EXTRACTION_PATHS[i];
        if (!path || !dot || !spec) continue;
        const len = path.getTotalLength();
        if (len < 10) continue;
        const u = (spec.offset + elapsed / spec.dur) % 1;
        const pt = path.getPointAtLength(u * len);
        const fade = u < 0.14 ? u / 0.14 : u > 0.86 ? (1 - u) / 0.14 : 1;
        dot.setAttribute("cx", pt.x.toFixed(1));
        dot.setAttribute("cy", pt.y.toFixed(1));
        dot.style.opacity = (0.92 * fade).toFixed(2);
      }
    };

    place(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    let rafId = 0;
    let lastNow = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const paused =
        document.hidden || !inView || document.documentElement.dataset.motion === "paused";
      if (!paused) {
        elapsed += dt;
        place(elapsed);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className={`relative select-none ${className}`.trim()}>
      <svg
        focusable="false"
        viewBox="0 0 460 390"
        fill="none"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <radialGradient id={auraGrad} cx="50%" cy="42%" r="52%">
            <stop offset="0%" stopColor="var(--atmo-lavender)" stopOpacity="0.68" />
            <stop offset="52%" stopColor="var(--atmo-rose)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={coverGrad} x1="12%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="var(--codex-cover-a)" />
            <stop offset="100%" stopColor="var(--codex-cover-b)" />
          </linearGradient>

          <linearGradient id={pageLeftGrad} x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="var(--codex-page-a)" />
            <stop offset="76%" stopColor="var(--codex-page-a)" />
            <stop offset="100%" stopColor="var(--codex-page-b)" />
          </linearGradient>

          <linearGradient id={pageRightGrad} x1="100%" y1="15%" x2="0%" y2="85%">
            <stop offset="0%" stopColor="var(--codex-page-a)" />
            <stop offset="74%" stopColor="var(--codex-page-a)" />
            <stop offset="100%" stopColor="var(--codex-page-b)" />
          </linearGradient>

          <linearGradient id={goldGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--hg-brass-rim)" />
            <stop offset="50%" stopColor="var(--decorative-gold)" />
            <stop offset="100%" stopColor="var(--hg-brass-dark)" />
          </linearGradient>

          <linearGradient id={orbitGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.14" />
            <stop offset="35%" stopColor="var(--decorative-gold)" stopOpacity="0.72" />
            <stop offset="72%" stopColor="var(--decorative-rose)" stopOpacity="0.46" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.14" />
          </linearGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft atmospheric halo behind codex & knowledge constellation */}
        <ellipse
          cx="230"
          cy="176"
          rx="196"
          ry="152"
          fill={`url(#${auraGrad})`}
          className="motion-glow-breathe"
        />

        {/* Subtle elliptical ground shadow responding gently beneath the floating book */}
        <ellipse
          cx="230"
          cy="362"
          rx="132"
          ry="13"
          fill="var(--codex-shadow)"
          className="motion-glow-breathe"
        />

        {/* Delicate Tilted Astronomical Orbit framing the Knowledge Constellation */}
        <g transform="rotate(-14 230 110)">
          <path
            ref={orbitRef}
            d={CONSTELLATION_ORBIT_D}
            stroke={`url(#${orbitGrad})`}
            strokeWidth="0.95"
            strokeDasharray="240 44 180 44"
          />
          <g ref={orbiterRef} transform="translate(394 110)">
            <path
              d="M 0 -5.4 C 0.5 -1.8 1.8 -0.5 5.4 0 C 1.8 0.5 0.5 1.8 0 5.4 C -0.5 1.8 -1.8 0.5 -5.4 0 C -1.8 -0.5 -0.5 -1.8 0 -5.4 Z"
              fill="var(--decorative-gold)"
              filter={`url(#${glowId})`}
            />
          </g>
        </g>

        {/* Ascending Entity-Extraction Trajectories (Book Highlights -> Constellation Nodes) */}
        <g>
          {EXTRACTION_PATHS.map((spec, idx) => (
            <g key={spec.id}>
              <path
                ref={(el) => {
                  extPathRefs.current[idx] = el;
                }}
                d={spec.d}
                stroke="var(--decorative-gold)"
                strokeWidth="0.85"
                strokeDasharray="2.5 5.5"
                strokeOpacity="0.46"
              />
              <circle
                ref={(el) => {
                  extDotRefs.current[idx] = el;
                }}
                cx="230"
                cy="180"
                r="2.4"
                fill="var(--decorative-gold)"
                filter={`url(#${glowId})`}
                style={{ opacity: 0.8 }}
              />
            </g>
          ))}
        </g>

        {/* Structured 11-Node Knowledge Constellation */}
        <g>
          {GRAPH_EDGES.map(([ai, bi], idx) => {
            const a = GRAPH_NODES[ai];
            const b = GRAPH_NODES[bi];
            if (!a || !b) return null;
            const isCoreEdge = ai === 0 || bi === 0;
            return (
              <line
                key={idx}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={isCoreEdge ? "var(--decorative-gold)" : "var(--decorative-lavender)"}
                strokeWidth={isCoreEdge ? "1.1" : "0.85"}
                strokeOpacity={isCoreEdge ? "0.68" : "0.48"}
              />
            );
          })}

          {GRAPH_NODES.map((node) => {
            if (node.tier === "core") {
              return (
                <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="13"
                    fill="var(--atmo-rose)"
                    opacity="0.58"
                    className="motion-glow-breathe"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="8.5"
                    fill="var(--codex-node-fill)"
                    stroke="var(--decorative-gold)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 0 -5.2 C 0.5 -1.6 1.6 -0.5 5.2 0 C 1.6 0.5 0.5 1.6 0 5.2 C -0.5 1.6 -1.6 0.5 -5.2 0 C -1.6 -0.5 -0.5 -1.6 0 -5.2 Z"
                    fill="var(--primary)"
                    filter={`url(#${glowId})`}
                  />
                </g>
              );
            }
            return (
              <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
                <circle
                  cx="0"
                  cy="0"
                  r={node.r}
                  fill="var(--codex-node-fill)"
                  stroke={node.tier === "primary" ? "var(--primary)" : "var(--decorative-gold)"}
                  strokeWidth={node.tier === "primary" ? "1.2" : "0.9"}
                />
                <circle
                  cx="0"
                  cy="0"
                  r={node.tier === "primary" ? "1.7" : "1.1"}
                  fill={
                    node.tier === "primary" ? "var(--decorative-gold)" : "var(--decorative-rose)"
                  }
                />
              </g>
            );
          })}
        </g>

        {/* Floating Open Hardcover Astronomical Research Codex */}
        <g className="motion-float">
          {/* Outer Dimensional Leather Cover with Antique Gold Bevel */}
          <path
            d="M 52 246 L 230 278 L 408 246 L 418 326 L 230 350 L 42 326 Z"
            fill={`url(#${coverGrad})`}
            stroke={`url(#${goldGrad})`}
            strokeWidth="1.35"
          />
          {/* Central Spine Ridge */}
          <path
            d="M 216 346 Q 230 356 244 346 L 240 326 L 220 326 Z"
            fill="var(--codex-cover-b)"
            stroke="var(--decorative-gold)"
            strokeWidth="0.9"
          />

          {/* Layered Ivory Page Stack Edges (physical page thickness) */}
          <path
            d="M 60 318 Q 146 296 230 330 Q 314 296 400 318 L 396 330 Q 314 312 230 340 Q 146 312 64 330 Z"
            fill="var(--codex-page-edge)"
            stroke="var(--codex-ink)"
            strokeWidth="0.6"
          />
          <path
            d="M 66 322 Q 148 303 230 334 Q 312 303 394 322"
            stroke="var(--codex-ink)"
            strokeWidth="0.55"
            strokeOpacity="0.65"
          />

          {/* Left Arched Open Parchment Page */}
          <path
            d="M 74 216 Q 152 198 230 232 L 230 330 Q 148 296 60 318 Z"
            fill={`url(#${pageLeftGrad})`}
            stroke="var(--codex-page-edge)"
            strokeWidth="0.9"
          />

          {/* Right Arched Open Parchment Page */}
          <path
            d="M 386 216 Q 308 198 230 232 L 230 330 Q 312 296 400 318 Z"
            fill={`url(#${pageRightGrad})`}
            stroke="var(--codex-page-edge)"
            strokeWidth="0.9"
          />

          {/* Central Gutter Crease Shadow */}
          <line
            x1="230"
            y1="232"
            x2="230"
            y2="330"
            stroke="var(--codex-cover-b)"
            strokeWidth="1.2"
            strokeOpacity="0.34"
          />

          {/* Subtle Gold Inner Page Framing */}
          <path
            d="M 86 226 Q 152 212 218 238"
            stroke="var(--decorative-gold)"
            strokeWidth="0.7"
            strokeOpacity="0.52"
          />
          <path
            d="M 374 226 Q 308 212 242 238"
            stroke="var(--decorative-gold)"
            strokeWidth="0.7"
            strokeOpacity="0.52"
          />

          {/* Left Page: Abstract Legal Document Typesetting + 3 Entity Highlights */}
          <g stroke="var(--codex-ink)" strokeWidth="1.5" strokeLinecap="round">
            <path d="M 96 240 Q 146 230 198 246" />
            <path d="M 94 252 Q 144 242 204 258" />
            <path d="M 92 264 Q 142 254 202 270" />
            <path d="M 90 278 Q 140 268 196 284" />
            <path d="M 88 290 Q 138 280 200 296" />
          </g>
          {/* Highlighted Entity Segments (Left Page) */}
          <rect
            x="114"
            y="246"
            width="42"
            height="6.5"
            rx="3"
            transform="rotate(-5 135 249)"
            fill="var(--codex-highlight-rose)"
          />
          <rect
            x="156"
            y="273"
            width="38"
            height="6.5"
            rx="3"
            transform="rotate(6 175 276)"
            fill="var(--codex-highlight-gold)"
          />

          {/* Right Page: Abstract Legal Document Typesetting + 2 Entity Highlights */}
          <g stroke="var(--codex-ink)" strokeWidth="1.5" strokeLinecap="round">
            <path d="M 262 246 Q 314 230 364 240" />
            <path d="M 256 258 Q 316 242 366 252" />
            <path d="M 258 270 Q 318 254 368 264" />
            <path d="M 264 284 Q 320 268 370 278" />
            <path d="M 260 296 Q 322 280 372 290" />
          </g>
          {/* Highlighted Entity Segments (Right Page) */}
          <rect
            x="304"
            y="251"
            width="44"
            height="6.5"
            rx="3"
            transform="rotate(5 326 254)"
            fill="var(--codex-highlight-rose)"
          />
          <rect
            x="270"
            y="278"
            width="40"
            height="6.5"
            rx="3"
            transform="rotate(-6 290 281)"
            fill="var(--codex-highlight-gold)"
          />

          {/* Dusty Rose Ribbon Bookmark with Antique Gold Tip */}
          <path
            d="M 226 326 L 234 326 L 237 368 L 230 360 L 223 368 Z"
            fill="var(--codex-bookmark)"
            stroke="var(--decorative-gold)"
            strokeWidth="0.7"
          />
        </g>

        {/* Two Restrained Surrounding Celestial Stars */}
        <path
          d="M 74 160 C 74.5 164.5 76.5 166.5 81 167 C 76.5 167.5 74.5 169.5 74 174 C 73.5 169.5 71.5 167.5 67 167 C 71.5 166.5 73.5 164.5 74 160 Z"
          fill="var(--decorative-gold)"
          className="motion-twinkle-a"
        />
        <circle
          cx="392"
          cy="154"
          r="1.7"
          fill="var(--decorative-rose)"
          className="motion-twinkle-b"
        />
      </svg>
    </div>
  );
}
