"use client";

import { useEffect, useId, useRef } from "react";
import {
  CONSTELLATION_EDGES,
  CONSTELLATION_NODES,
  CRYSTAL_CENTER,
  DISTANT_DUST,
  DOCUMENT_HIGHLIGHTS,
  EXTRACTION_TRAILS,
  FRONT_ORBIT_D,
  REAR_ORBIT_D,
} from "./celestial-codex-data";

interface CelestialCodexProps {
  readonly className?: string;
}

function toneColor(tone: "rose" | "gold" | "lav"): string {
  if (tone === "gold") return "var(--decorative-gold)";
  if (tone === "lav") return "var(--decorative-lavender)";
  return "var(--decorative-rose)";
}

function highlightFill(tone: "rose" | "gold" | "lav"): string {
  if (tone === "gold") return "var(--codex-highlight-gold)";
  if (tone === "lav") return "var(--codex-highlight-lav)";
  return "var(--codex-highlight-rose)";
}

export function CelestialCodex({ className = "" }: CelestialCodexProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const bookFloatRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);
  const pageLeftLiftRef = useRef<SVGPathElement>(null);
  const pageRightLiftRef = useRef<SVGPathElement>(null);
  const ribbonRef = useRef<SVGGElement>(null);
  const constellationLayerRef = useRef<SVGGElement>(null);
  const dustLayerRef = useRef<SVGGElement>(null);
  const crystalGroupRef = useRef<SVGGElement>(null);
  const crystalSpecRef = useRef<SVGPolygonElement>(null);

  const rearOrbitRef = useRef<SVGPathElement>(null);
  const frontOrbitRef = useRef<SVGPathElement>(null);
  const rearStarRef = useRef<SVGGElement>(null);
  const frontStarRef = useRef<SVGGElement>(null);

  const trailPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const trailDotRefs = useRef<(SVGGElement | null)[]>([]);
  const highlightRefs = useRef<(SVGRectElement | null)[]>([]);
  const nodePulseRefs = useRef<(SVGCircleElement | null)[]>([]);

  const auraGrad = useId();
  const shadowGrad = useId();
  const coverGrad = useId();
  const spineGlowGrad = useId();
  const pageLeftGrad = useId();
  const pageRightGrad = useId();
  const pageMidGrad = useId();
  const goldGrad = useId();
  const ribbonGrad = useId();
  const orbitGrad = useId();
  const leatherPattern = useId();
  const glowId = useId();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    let pxTarget = 0;
    let pyTarget = 0;
    let pxCur = 0;
    let pyCur = 0;

    const onMove = (e: PointerEvent) => {
      if (!finePointer || prefersReduced) {
        return;
      }
      const r = wrap.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      pxTarget = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      pyTarget = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    };
    const onLeave = () => {
      pxTarget = 0;
      pyTarget = 0;
    };

    if (finePointer && !prefersReduced) {
      wrap.addEventListener("pointermove", onMove, { passive: true });
      wrap.addEventListener("pointerleave", onLeave, { passive: true });
    }

    const renderDynamicState = (elapsed: number) => {
      // A. Floating book (7.4s smooth wave, 5.5px amplitude) + inverse-synced feathered ground shadow
      const floatWave = Math.sin((elapsed / 7.4) * Math.PI * 2);
      const floatY = floatWave * -5.2;
      const floatRot = Math.sin((elapsed / 11.2) * Math.PI * 2) * 0.45;
      const bookTx = pxCur * 2.6;
      const bookTy = floatY + pyCur * 2.0;

      if (bookFloatRef.current) {
        bookFloatRef.current.setAttribute(
          "transform",
          `translate(${bookTx.toFixed(2)} ${bookTy.toFixed(2)}) rotate(${floatRot.toFixed(2)} 240 300)`
        );
      }

      if (shadowRef.current) {
        const scaleX = 1 + floatWave * 0.045;
        const opacity = 0.78 - floatWave * 0.14;
        shadowRef.current.setAttribute("rx", (152 * scaleX).toFixed(1));
        shadowRef.current.style.opacity = opacity.toFixed(2);
      }

      // B. Subtle wind-lift breathing on upper outer parchment edges (anchored at central spine)
      if (pageLeftLiftRef.current) {
        const lift = Math.sin((elapsed / 11.5) * Math.PI * 2) * 1.1;
        pageLeftLiftRef.current.setAttribute("transform", `rotate(${lift.toFixed(2)} 240 248)`);
      }
      if (pageRightLiftRef.current) {
        const lift = Math.sin((elapsed / 13.8) * Math.PI * 2 + 1.2) * -0.95;
        pageRightLiftRef.current.setAttribute("transform", `rotate(${lift.toFixed(2)} 240 248)`);
      }

      // E. Gentle satin bookmark sway
      if (ribbonRef.current) {
        const sway = Math.sin((elapsed / 8.6) * Math.PI * 2) * 1.8;
        ribbonRef.current.setAttribute("transform", `rotate(${sway.toFixed(2)} 240 338)`);
      }

      // F. Multi-layer parallax for constellation, crystal & distant stardust
      const constTx = pxCur * -5.4;
      const constTy = pyCur * -4.2;
      if (constellationLayerRef.current) {
        constellationLayerRef.current.setAttribute(
          "transform",
          `translate(${constTx.toFixed(2)} ${constTy.toFixed(2)})`
        );
      }
      if (dustLayerRef.current) {
        dustLayerRef.current.setAttribute(
          "transform",
          `translate(${(pxCur * 7.8).toFixed(2)} ${(pyCur * 5.8).toFixed(2)})`
        );
      }

      // C. Synchronized Entity Extraction Sequence: Highlight Glow -> Traveling Light -> Receiving Node Pulse -> Crystal Illumination
      let crystalBoost = 0;
      const nodeBoosts = new Map<number, number>();

      for (let i = 0; i < EXTRACTION_TRAILS.length; i++) {
        const spec = EXTRACTION_TRAILS[i];
        const path = trailPathRefs.current[i];
        const dot = trailDotRefs.current[i];
        const hl = highlightRefs.current[i];
        if (!spec || !path || !dot) continue;

        const len = path.getTotalLength();
        if (len < 12) continue;

        const u = (spec.offset + elapsed / spec.duration) % 1;
        const pt = path.getPointAtLength(u * len);

        // Source highlight glows brightly right as particle departs (u in 0..0.24)
        if (hl) {
          const srcPulse = u < 0.24 ? Math.sin((u / 0.24) * Math.PI) : 0;
          hl.style.opacity = (0.58 + srcPulse * 0.42).toFixed(2);
        }

        // Particle visibility & diamond scaling near arrival
        const vis = u < 0.1 ? u / 0.1 : u > 0.92 ? (1 - u) / 0.08 : 1;
        const scale = 0.78 + u * 0.45;
        dot.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) scale(${scale.toFixed(2)})`
        );
        dot.style.opacity = (0.95 * vis).toFixed(2);

        // Receiving node pulse when particle arrives (u in 0.80..1.0)
        if (u > 0.8) {
          const arrive = Math.sin(((u - 0.8) / 0.2) * Math.PI);
          nodeBoosts.set(
            spec.targetNodeIndex,
            Math.max(nodeBoosts.get(spec.targetNodeIndex) ?? 0, arrive)
          );
          crystalBoost = Math.max(crystalBoost, arrive * 0.8);
        }
      }

      for (let i = 0; i < CONSTELLATION_NODES.length; i++) {
        const ring = nodePulseRefs.current[i];
        if (!ring) continue;
        const boost = nodeBoosts.get(i) ?? 0;
        ring.style.opacity = (boost * 0.85).toFixed(2);
        ring.setAttribute("r", (CONSTELLATION_NODES[i].r + 2.5 + boost * 4.5).toFixed(1));
      }

      // Gentle independent float & pointer-reactive facet highlight on central diamond crystal
      if (crystalGroupRef.current) {
        const cy = Math.sin((elapsed / 6.2) * Math.PI * 2 + 0.8) * -3.2;
        const cScale = 1 + crystalBoost * 0.06;
        crystalGroupRef.current.setAttribute(
          "transform",
          `translate(${CRYSTAL_CENTER.x} ${(CRYSTAL_CENTER.y + cy).toFixed(2)}) scale(${cScale.toFixed(3)})`
        );
      }
      if (crystalSpecRef.current) {
        const specOp = 0.52 + crystalBoost * 0.36 + Math.abs(pxCur) * 0.14;
        crystalSpecRef.current.style.opacity = Math.min(0.95, specOp).toFixed(2);
      }

      // D. 3D-occluded traveling star along rear & front elliptical orbit (30s cycle)
      if (
        rearOrbitRef.current &&
        frontOrbitRef.current &&
        rearStarRef.current &&
        frontStarRef.current
      ) {
        const cycle = (0.62 + elapsed / 30) % 1;
        if (cycle < 0.5) {
          const pt = rearOrbitRef.current.getPointAtLength(
            cycle * 2 * rearOrbitRef.current.getTotalLength()
          );
          rearStarRef.current.setAttribute(
            "transform",
            `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`
          );
          rearStarRef.current.style.opacity = "0.7";
          frontStarRef.current.style.opacity = "0";
        } else {
          const pt = frontOrbitRef.current.getPointAtLength(
            (cycle - 0.5) * 2 * frontOrbitRef.current.getTotalLength()
          );
          frontStarRef.current.setAttribute(
            "transform",
            `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`
          );
          frontStarRef.current.style.opacity = "1";
          rearStarRef.current.style.opacity = "0";
        }
      }
    };

    // Initial curated static state (also serves reduced-motion & paused state cleanly)
    renderDynamicState(0);

    if (prefersReduced) {
      return () => {
        io.disconnect();
      };
    }

    let rafId = 0;
    let lastNow = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const paused = document.hidden || !inView;
      if (!paused) {
        elapsed += dt;
        pxCur += (pxTarget - pxCur) * 0.06;
        pyCur += (pyTarget - pyCur) * 0.06;
        renderDynamicState(elapsed);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      if (finePointer) {
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
      }
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className={`relative select-none ${className}`.trim()}>
      <svg
        focusable="false"
        viewBox="0 0 480 426"
        fill="none"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          {/* Soft atmospheric aura */}
          <radialGradient id={auraGrad} cx="52%" cy="40%" r="52%">
            <stop offset="0%" stopColor="var(--atmo-lavender)" stopOpacity="0.72" />
            <stop offset="48%" stopColor="var(--atmo-rose)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          {/* Feathered diffuse ground shadow (replaces flat black oval) */}
          <radialGradient id={shadowGrad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--codex-shadow)" stopOpacity="0.78" />
            <stop offset="56%" stopColor="var(--codex-shadow)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--codex-shadow)" stopOpacity="0" />
          </radialGradient>

          {/* Warm illumination rising from the central book spine */}
          <radialGradient id={spineGlowGrad} cx="50%" cy="85%" r="65%">
            <stop offset="0%" stopColor="var(--codex-spine-glow)" stopOpacity="0.9" />
            <stop offset="58%" stopColor="var(--atmo-rose)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--atmo-rose)" stopOpacity="0" />
          </radialGradient>

          {/* Rich plum/berry hardcover leather gradient */}
          <linearGradient id={coverGrad} x1="8%" y1="0%" x2="92%" y2="100%">
            <stop offset="0%" stopColor="var(--codex-cover-a)" />
            <stop offset="55%" stopColor="var(--codex-cover-b)" />
            <stop offset="100%" stopColor="var(--codex-cover-a)" />
          </linearGradient>

          {/* Subtle leather stipple texture */}
          <pattern id={leatherPattern} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="4" r="0.55" fill="var(--decorative-gold)" opacity="0.14" />
            <circle cx="10" cy="9" r="0.5" fill="#ffffff" opacity="0.06" />
          </pattern>

          {/* Volumetric curved parchment page gradients (upper-left directional light) */}
          <linearGradient id={pageLeftGrad} x1="6%" y1="12%" x2="96%" y2="88%">
            <stop offset="0%" stopColor="var(--codex-page-a)" />
            <stop offset="68%" stopColor="var(--codex-page-a)" />
            <stop offset="92%" stopColor="var(--codex-page-b)" />
            <stop offset="100%" stopColor="var(--codex-page-edge)" />
          </linearGradient>

          <linearGradient id={pageRightGrad} x1="4%" y1="18%" x2="94%" y2="84%">
            <stop offset="0%" stopColor="var(--codex-page-edge)" />
            <stop offset="14%" stopColor="var(--codex-page-b)" />
            <stop offset="46%" stopColor="var(--codex-page-a)" />
            <stop offset="100%" stopColor="var(--codex-page-b)" />
          </linearGradient>

          <linearGradient id={pageMidGrad} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--codex-page-b)" />
            <stop offset="50%" stopColor="var(--codex-page-edge)" />
            <stop offset="100%" stopColor="var(--codex-page-b)" />
          </linearGradient>

          <linearGradient id={goldGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--hg-brass-rim)" />
            <stop offset="46%" stopColor="var(--decorative-gold)" />
            <stop offset="100%" stopColor="var(--hg-brass-dark)" />
          </linearGradient>

          {/* Dusty-rose satin ribbon gradient */}
          <linearGradient id={ribbonGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--codex-bookmark-light)" />
            <stop offset="48%" stopColor="var(--codex-bookmark)" />
            <stop offset="100%" stopColor="var(--codex-bookmark-dark)" />
          </linearGradient>

          <linearGradient id={orbitGrad} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.12" />
            <stop offset="30%" stopColor="var(--decorative-gold)" stopOpacity="0.72" />
            <stop offset="72%" stopColor="var(--decorative-rose)" stopOpacity="0.48" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.12" />
          </linearGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Layer 1: Atmospheric Lavender/Rose Aura & Diffuse Feathered Ground Shadow */}
        <ellipse
          cx="244"
          cy="184"
          rx="208"
          ry="166"
          fill={`url(#${auraGrad})`}
          className="motion-glow-breathe"
        />
        <ellipse ref={shadowRef} cx="240" cy="392" rx="152" ry="24" fill={`url(#${shadowGrad})`} />

        {/* Layer 2: Distant Stars & Stardust (foreground parallax layer) */}
        <g ref={dustLayerRef}>
          {DISTANT_DUST.map((d, idx) => (
            <circle
              key={idx}
              cx={d.x}
              cy={d.y}
              r={d.r}
              fill={idx % 2 === 0 ? "var(--decorative-gold)" : "var(--decorative-rose)"}
              opacity={d.twinkle ? 0.85 : 0.52}
              className={d.twinkle ? `motion-twinkle-${d.twinkle}` : undefined}
            />
          ))}
        </g>

        {/* Layer 3 & 4: Rear Orbit -> Asymmetric 15-Node Neural Constellation -> Faceted Crystal -> Front Orbit */}
        <g ref={constellationLayerRef}>
          {/* Rear occluded orbital arc */}
          <g transform="rotate(-15 242 118)">
            <path
              ref={rearOrbitRef}
              d={REAR_ORBIT_D}
              stroke={`url(#${orbitGrad})`}
              strokeWidth="0.9"
              strokeOpacity="0.6"
            />
            <g ref={rearStarRef} style={{ opacity: 0 }}>
              <circle cx="0" cy="0" r="2.2" fill="var(--decorative-gold)" />
            </g>
          </g>

          {/* Asymmetric Branching Constellation Connections */}
          <g>
            {CONSTELLATION_EDGES.map(([ai, bi], idx) => {
              const a = ai === -1 ? CRYSTAL_CENTER : CONSTELLATION_NODES[ai];
              const b = bi === -1 ? CRYSTAL_CENTER : CONSTELLATION_NODES[bi];
              if (!a || !b) return null;
              const isCrystalEdge = ai === -1 || bi === -1;
              return (
                <line
                  key={idx}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isCrystalEdge ? "var(--decorative-gold)" : "var(--decorative-lavender)"}
                  strokeWidth={isCrystalEdge ? "1.1" : "0.8"}
                  strokeOpacity={isCrystalEdge ? "0.68" : "0.48"}
                  strokeDasharray={idx % 5 === 0 && !isCrystalEdge ? "3 4" : undefined}
                />
              );
            })}
          </g>

          {/* 15 Varied Constellation Nodes + Receiving Light-Pulse Halos */}
          <g>
            {CONSTELLATION_NODES.map((node, idx) => (
              <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
                {/* Receiving pulse ring triggered when an extracted entity reaches this node */}
                <circle
                  ref={(el) => {
                    nodePulseRefs.current[idx] = el;
                  }}
                  cx="0"
                  cy="0"
                  r={node.r + 3}
                  stroke="var(--decorative-gold)"
                  strokeWidth="1.1"
                  fill="none"
                  style={{ opacity: 0 }}
                />

                {node.star ? (
                  <path
                    d="M 0 -6.4 C 0.6 -1.8 1.8 -0.6 6.4 0 C 1.8 0.6 0.6 1.8 0 6.4 C -0.6 1.8 -1.8 0.6 -6.4 0 C -1.8 -0.6 -0.6 -1.8 0 -6.4 Z"
                    fill="var(--decorative-gold)"
                    filter={`url(#${glowId})`}
                    className={node.twinkle ? `motion-twinkle-${node.twinkle}` : undefined}
                  />
                ) : (
                  <>
                    <circle
                      cx="0"
                      cy="0"
                      r={node.r}
                      fill="var(--codex-node-fill)"
                      stroke={
                        node.tier === "primary"
                          ? "var(--primary)"
                          : node.tier === "secondary"
                            ? "var(--decorative-gold)"
                            : "var(--decorative-lavender)"
                      }
                      strokeWidth={node.tier === "primary" ? "1.2" : "0.85"}
                      className={node.twinkle ? `motion-twinkle-${node.twinkle}` : undefined}
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r={node.tier === "primary" ? "1.6" : "0.95"}
                      fill={
                        node.tier === "primary"
                          ? "var(--decorative-gold)"
                          : "var(--decorative-rose)"
                      }
                    />
                  </>
                )}
              </g>
            ))}
          </g>

          {/* Central Faceted Rose-Quartz Diamond Crystal (Intelligence Core) */}
          <g ref={crystalGroupRef} transform={`translate(${CRYSTAL_CENTER.x} ${CRYSTAL_CENTER.y})`}>
            <circle
              cx="0"
              cy="0"
              r="22"
              fill="var(--atmo-rose)"
              opacity="0.55"
              className="motion-glow-breathe"
            />
            {/* 4 Dimensional Shaded Diamond Facets */}
            <polygon
              points="0,-19 13,0 0,-2"
              fill="var(--codex-crystal-a)"
              stroke="var(--decorative-gold)"
              strokeWidth="0.7"
            />
            <polygon
              points="0,-19 -13,0 0,-2"
              fill="var(--codex-crystal-b)"
              stroke="var(--decorative-gold)"
              strokeWidth="0.7"
            />
            <polygon
              points="0,19 13,0 0,-2"
              fill="var(--codex-crystal-b)"
              stroke="var(--decorative-gold)"
              strokeWidth="0.7"
            />
            <polygon
              points="0,19 -13,0 0,-2"
              fill="var(--codex-crystal-c)"
              stroke="var(--decorative-gold)"
              strokeWidth="0.7"
            />
            {/* Pointer-reactive upper-left specular glint */}
            <polygon
              ref={crystalSpecRef}
              points="0,-16 6,-3 0,-5 -4,-2"
              fill="#ffffff"
              style={{ opacity: 0.56 }}
            />
          </g>

          {/* Front orbital arc occluding constellation cleanly + front traveling star */}
          <g transform="rotate(-15 242 118)">
            <path
              ref={frontOrbitRef}
              d={FRONT_ORBIT_D}
              stroke={`url(#${orbitGrad})`}
              strokeWidth="1.05"
              strokeOpacity="0.88"
            />
            <g ref={frontStarRef} style={{ opacity: 1 }}>
              <path
                d="M 0 -5.6 C 0.5 -1.6 1.6 -0.5 5.6 0 C 1.6 0.5 0.5 1.6 0 5.6 C -0.5 1.6 -1.6 0.5 -5.6 0 C -1.6 -0.5 -0.5 -1.6 0 -5.6 Z"
                fill="var(--decorative-gold)"
                filter={`url(#${glowId})`}
              />
            </g>
          </g>
        </g>

        {/* Layer 5: Luminous Entity-Extraction Trails rising from highlighted legal entities */}
        <g>
          {EXTRACTION_TRAILS.map((spec, idx) => (
            <g key={spec.id}>
              <path
                ref={(el) => {
                  trailPathRefs.current[idx] = el;
                }}
                d={spec.d}
                stroke={toneColor(spec.tone)}
                strokeWidth="0.95"
                strokeOpacity="0.44"
                strokeDasharray="3 5"
              />
              <g
                ref={(el) => {
                  trailDotRefs.current[idx] = el;
                }}
                transform={`translate(${spec.sourceX} ${spec.sourceY})`}
              >
                <path
                  d="M 0 -3.6 L 2.2 0 L 0 3.6 L -2.2 0 Z"
                  fill={toneColor(spec.tone)}
                  filter={`url(#${glowId})`}
                />
              </g>
            </g>
          ))}
        </g>

        {/* Layer 6: Floating 2.5D Open Hardcover Celestial Codex Book */}
        <g ref={bookFloatRef}>
          {/* Warm atmospheric light radiating from central spine gutter */}
          <ellipse cx="240" cy="252" rx="118" ry="54" fill={`url(#${spineGlowGrad})`} />

          {/* Hardcover Leather Boards (lower edge thickness + 3/4 perspective bevel) */}
          <path
            d="M 46 254 L 240 288 L 434 252 L 444 334 L 240 364 L 36 336 Z"
            fill="var(--codex-cover-b)"
          />
          <path
            d="M 48 248 L 240 282 L 432 246 L 440 326 L 240 356 L 40 328 Z"
            fill={`url(#${coverGrad})`}
            stroke={`url(#${goldGrad})`}
            strokeWidth="1.4"
          />
          <path
            d="M 48 248 L 240 282 L 432 246 L 440 326 L 240 356 L 40 328 Z"
            fill={`url(#${leatherPattern})`}
          />

          {/* Thin Champagne Gold Double Border & Celestial Corner Ornaments on Cover */}
          <path
            d="M 55 256 L 46 321 L 240 349 L 434 319 L 425 254"
            stroke="var(--decorative-gold)"
            strokeWidth="0.7"
            strokeOpacity="0.55"
            fill="none"
          />
          <circle cx="52" cy="318" r="2" fill="var(--decorative-gold)" opacity="0.75" />
          <circle cx="428" cy="316" r="2" fill="var(--decorative-gold)" opacity="0.75" />

          {/* Sculpted Central Spine Ridge */}
          <path
            d="M 222 350 Q 240 364 258 350 L 254 332 L 226 332 Z"
            fill="var(--codex-cover-b)"
            stroke="var(--decorative-gold)"
            strokeWidth="0.95"
          />

          {/* Curved Dusty-Rose Satin Bookmark Ribbon with Fishtail & Subtle Sway */}
          <g ref={ribbonRef}>
            <path
              d="M 234 336 C 232 356 238 370 245 384 L 236 376 L 226 385 C 226 368 225 352 228 336 Z"
              fill={`url(#${ribbonGrad})`}
              stroke="var(--decorative-gold)"
              strokeWidth="0.65"
            />
            <path
              d="M 231 338 C 230 355 233 367 236 374"
              stroke="var(--codex-bookmark-light)"
              strokeWidth="0.9"
              strokeOpacity="0.55"
            />
          </g>

          {/* Multi-Layer Fanned Ivory Page Stack (depth + paper striations) */}
          <path
            d="M 58 320 Q 150 296 240 338 Q 330 296 422 318 L 417 334 Q 330 314 240 349 Q 150 316 63 336 Z"
            fill={`url(#${pageMidGrad})`}
            stroke="var(--codex-ink)"
            strokeWidth="0.65"
          />
          <path
            d="M 62 325 Q 150 304 240 342 Q 330 304 418 323"
            stroke="var(--codex-ink)"
            strokeWidth="0.5"
            strokeOpacity="0.6"
          />
          <path
            d="M 64 330 Q 150 310 240 346 Q 330 310 416 328"
            stroke="var(--codex-ink)"
            strokeWidth="0.45"
            strokeOpacity="0.45"
          />

          {/* Secondary Subtle Page Layer Underneath Main Spread */}
          <path
            d="M 66 226 Q 152 204 240 244 L 240 336 Q 150 298 58 320 Z"
            fill="var(--codex-page-b)"
            stroke="var(--codex-page-edge)"
            strokeWidth="0.7"
          />
          <path
            d="M 414 224 Q 328 202 240 244 L 240 336 Q 330 298 422 318 Z"
            fill="var(--codex-page-b)"
            stroke="var(--codex-page-edge)"
            strokeWidth="0.7"
          />

          {/* Gently Lifting Top Left Parchment Page (asymmetric organic arch) */}
          <path
            ref={pageLeftLiftRef}
            d="M 76 214 Q 158 192 240 240 L 240 334 Q 154 294 64 316 Z"
            fill={`url(#${pageLeftGrad})`}
            stroke="var(--codex-page-edge)"
            strokeWidth="0.9"
          />

          {/* Gently Lifting Top Right Parchment Page (slightly higher dynamic arch) */}
          <path
            ref={pageRightLiftRef}
            d="M 402 210 Q 322 190 240 240 L 240 334 Q 326 292 416 314 Z"
            fill={`url(#${pageRightGrad})`}
            stroke="var(--codex-page-edge)"
            strokeWidth="0.9"
          />

          {/* Deep Central Gutter Crease Ambient Occlusion */}
          <path
            d="M 240 240 L 240 334"
            stroke="var(--codex-cover-b)"
            strokeWidth="1.6"
            strokeOpacity="0.34"
          />
          <path
            d="M 237 242 L 237 332 M 243 242 L 243 332"
            stroke="var(--codex-page-edge)"
            strokeWidth="1"
            strokeOpacity="0.5"
          />

          {/* Delicate Gold Header Rules on Both Pages */}
          <path
            d="M 92 230 Q 158 214 222 246"
            stroke="var(--decorative-gold)"
            strokeWidth="0.75"
            strokeOpacity="0.55"
          />
          <path
            d="M 386 226 Q 320 212 258 246"
            stroke="var(--decorative-gold)"
            strokeWidth="0.75"
            strokeOpacity="0.55"
          />

          {/* Structured Legal Document Typesetting (Headings, Paragraphs & Indented Clauses) */}
          <g stroke="var(--codex-ink)" strokeLinecap="round">
            {/* Left Page: Document Heading + Paragraph 1 + Clause Block */}
            <path d="M 98 244 Q 146 234 186 244" strokeWidth="2.1" />
            <path d="M 95 256 Q 150 244 214 260" strokeWidth="1.3" />
            <path d="M 93 266 Q 148 254 212 270" strokeWidth="1.3" />
            <path d="M 91 276 Q 142 266 198 278" strokeWidth="1.3" />
            <path d="M 94 290 Q 140 280 182 290" strokeWidth="1.8" opacity="0.82" />
            <path d="M 88 300 Q 144 288 210 304" strokeWidth="1.3" />
            <path d="M 86 310 Q 134 300 192 312" strokeWidth="1.3" />

            {/* Right Page: Subheading + Paragraph + Structured Ruling Section */}
            <path d="M 268 248 Q 316 234 366 242" strokeWidth="2.1" />
            <path d="M 264 260 Q 322 246 382 254" strokeWidth="1.3" />
            <path d="M 266 270 Q 324 256 384 264" strokeWidth="1.3" />
            <path d="M 272 280 Q 324 268 372 274" strokeWidth="1.3" />
            <path d="M 268 294 Q 318 282 362 288" strokeWidth="1.8" opacity="0.82" />
            <path d="M 266 304 Q 326 290 386 298" strokeWidth="1.3" />
            <path d="M 272 314 Q 324 302 376 308" strokeWidth="1.3" />
          </g>

          {/* 4 Luminous Highlighted Legal Entity Regions (synchronized sources for extraction trails) */}
          {DOCUMENT_HIGHLIGHTS.map((hl, idx) => (
            <rect
              key={hl.id}
              ref={(el) => {
                highlightRefs.current[idx] = el;
              }}
              x={hl.x}
              y={hl.y}
              width={hl.width}
              height="6.5"
              rx="3.2"
              transform={`rotate(${hl.rotate} ${hl.x + hl.width / 2} ${hl.y + 3.25})`}
              fill={highlightFill(hl.tone)}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
