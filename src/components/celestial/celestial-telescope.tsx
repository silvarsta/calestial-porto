"use client";

import { useEffect, useId, useRef } from "react";
import {
  OBSERVATION_RAYS,
  OBSERVATORY_STARDUST,
  TELESCOPE_BASE_ANGLE,
  TELESCOPE_CONSTELLATION_EDGES,
  TELESCOPE_CONSTELLATION_NODES,
  TELESCOPE_PIVOT,
} from "./celestial-telescope-data";

interface CelestialTelescopeProps {
  readonly className?: string;
}

function rayToneColor(tone: "gold" | "rose" | "lavender"): string {
  if (tone === "rose") return "var(--decorative-rose)";
  if (tone === "lavender") return "var(--decorative-lavender)";
  return "var(--decorative-gold)";
}

export function CelestialTelescope({ className = "" }: CelestialTelescopeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tubePivotRef = useRef<SVGGElement>(null);
  const lensGlintRef = useRef<SVGGElement>(null);
  const constellationLayerRef = useRef<SVGGElement>(null);
  const stardustLayerRef = useRef<SVGGElement>(null);
  const crystalRef = useRef<SVGGElement>(null);

  const rayPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const rayPulseRefs = useRef<(SVGGElement | null)[]>([]);
  const nodeRingRefs = useRef<(SVGCircleElement | null)[]>([]);

  const haloGrad = useId();
  const skyAuroraGrad = useId();
  const shadowGrad = useId();
  const enamelGrad = useId();
  const dewEnamelGrad = useId();
  const brassCylGrad = useId();
  const brassFlatGrad = useId();
  const brassKnobGrad = useId();
  const tripodFrontGrad = useId();
  const tripodMidGrad = useId();
  const tripodRearGrad = useId();
  const lensBaseGrad = useId();
  const lensIridescentGrad = useId();
  const lensRimGrad = useId();
  const orbitGrad = useId();
  const coneGrad = useId();
  const glowFilter = useId();
  const barrelClip = useId();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    let targetAngle = 0;
    let currentAngle = 0;
    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer || prefersReduced) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));

      // Subtle mechanical elevation tracking (clamped to ~3.4 deg) around the mounting pivot
      targetAngle = Math.max(-3.4, Math.min(3.4, ny * 2.8 - nx * 1.1));
      targetPx = nx;
      targetPy = ny;
    };

    const onPointerLeave = () => {
      targetAngle = 0;
      targetPx = 0;
      targetPy = 0;
    };

    if (finePointer && !prefersReduced) {
      wrap.addEventListener("pointermove", onPointerMove, { passive: true });
      wrap.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    const renderFrame = (elapsed: number) => {
      // Gentle ambient breath (also serves touch/mobile viewports without cursor dependency)
      const ambientSweep = Math.sin((elapsed / 12.5) * Math.PI * 2) * (finePointer ? 0.55 : 1.15);
      const totalRot = TELESCOPE_BASE_ANGLE + currentAngle + ambientSweep;

      if (tubePivotRef.current) {
        tubePivotRef.current.setAttribute(
          "transform",
          `translate(${TELESCOPE_PIVOT.x} ${TELESCOPE_PIVOT.y}) rotate(${totalRot.toFixed(2)})`
        );
      }

      // Moving specular optical glint inside the objective lens
      if (lensGlintRef.current) {
        const glintX = Math.sin((elapsed / 7.2) * Math.PI * 2) * 1.2 + currentPx * 1.8;
        const glintY = Math.cos((elapsed / 8.8) * Math.PI * 2) * 2.1 + currentPy * 2.4;
        lensGlintRef.current.setAttribute(
          "transform",
          `translate(${glintX.toFixed(2)} ${glintY.toFixed(2)})`
        );
      }

      // Subtle foreground/background parallax for constellation cluster, crystal & distant stardust
      if (constellationLayerRef.current) {
        const cx = currentPx * -5.2;
        const cy = currentPy * -3.8;
        constellationLayerRef.current.setAttribute(
          "transform",
          `translate(${cx.toFixed(2)} ${cy.toFixed(2)})`
        );
      }

      if (stardustLayerRef.current) {
        const sx = currentPx * 6.4;
        const sy = currentPy * 4.6;
        stardustLayerRef.current.setAttribute(
          "transform",
          `translate(${sx.toFixed(2)} ${sy.toFixed(2)})`
        );
      }

      if (crystalRef.current) {
        const floatY = Math.sin((elapsed / 6.8) * Math.PI * 2) * -3.2;
        crystalRef.current.setAttribute("transform", `translate(514 ${(132 + floatY).toFixed(2)})`);
      }

      // Traveling starlight pulses from the objective lens out to featured constellation nodes
      const nodePulses = new Map<number, number>();
      for (let i = 0; i < OBSERVATION_RAYS.length; i++) {
        const spec = OBSERVATION_RAYS[i];
        const path = rayPathRefs.current[i];
        const pulse = rayPulseRefs.current[i];
        if (!spec || !path || !pulse) continue;

        const len = path.getTotalLength();
        if (len < 12) continue;

        const u = (spec.offset + elapsed / spec.duration) % 1;
        const pt = path.getPointAtLength(u * len);
        const vis = u < 0.12 ? u / 0.12 : u > 0.88 ? (1 - u) / 0.12 : 1;
        const scale = 0.72 + Math.sin(u * Math.PI) * 0.45;

        pulse.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) scale(${scale.toFixed(2)})`
        );
        pulse.style.opacity = (vis * 0.92).toFixed(2);

        if (u > 0.78) {
          const arrival = Math.sin(((u - 0.78) / 0.22) * Math.PI);
          nodePulses.set(
            spec.targetNodeIndex,
            Math.max(nodePulses.get(spec.targetNodeIndex) ?? 0, arrival)
          );
        }
      }

      for (let i = 0; i < TELESCOPE_CONSTELLATION_NODES.length; i++) {
        const ring = nodeRingRefs.current[i];
        if (!ring) continue;
        const boost = nodePulses.get(i) ?? 0;
        const baseR = TELESCOPE_CONSTELLATION_NODES[i].r;
        ring.setAttribute("r", (baseR + 2.8 + boost * 5.2).toFixed(1));
        ring.style.opacity = (boost * 0.85).toFixed(2);
      }
    };

    // Initial curated static pose (also cleanly rendered for reduced motion)
    renderFrame(0);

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
      if (!document.hidden && inView) {
        elapsed += dt;
        currentAngle += (targetAngle - currentAngle) * 0.065;
        currentPx += (targetPx - currentPx) * 0.06;
        currentPy += (targetPy - currentPy) * 0.06;
        renderFrame(elapsed);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      if (finePointer) {
        wrap.removeEventListener("pointermove", onPointerMove);
        wrap.removeEventListener("pointerleave", onPointerLeave);
      }
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative select-none ${className}`.trim()}>
      <svg
        role="img"
        aria-label="Layered astronomical refracting telescope aimed toward a constellation cluster"
        viewBox="0 0 560 400"
        fill="none"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          {/* Atmospheric halo behind the telescope and upper-right sky */}
          <radialGradient id={haloGrad} cx="46%" cy="52%" r="54%">
            <stop offset="0%" stopColor="var(--atmo-lavender)" stopOpacity="0.72" />
            <stop offset="52%" stopColor="var(--atmo-rose)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={skyAuroraGrad} cx="78%" cy="24%" r="42%">
            <stop offset="0%" stopColor="var(--atmo-rose)" stopOpacity="0.58" />
            <stop offset="55%" stopColor="var(--atmo-lavender)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          {/* Diffuse feathered grounding shadow (never a solid black oval) */}
          <radialGradient id={shadowGrad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--tel-shadow)" stopOpacity="0.82" />
            <stop offset="56%" stopColor="var(--tel-shadow)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--tel-shadow)" stopOpacity="0" />
          </radialGradient>

          {/* Deep plum enamel cylindrical volume gradient (upper-left directional lighting) */}
          <linearGradient id={enamelGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--tel-enamel-dark)" />
            <stop offset="14%" stopColor="var(--tel-enamel-light)" />
            <stop offset="28%" stopColor="var(--tel-enamel-highlight)" />
            <stop offset="46%" stopColor="var(--tel-enamel-mid)" />
            <stop offset="82%" stopColor="var(--tel-enamel-dark)" />
            <stop offset="100%" stopColor="var(--tel-enamel-light)" stopOpacity="0.82" />
          </linearGradient>

          <linearGradient id={dewEnamelGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--tel-enamel-mid)" />
            <stop offset="18%" stopColor="var(--tel-enamel-highlight)" />
            <stop offset="32%" stopColor="var(--tel-enamel-light)" />
            <stop offset="68%" stopColor="var(--tel-enamel-mid)" />
            <stop offset="90%" stopColor="var(--tel-enamel-dark)" />
            <stop offset="100%" stopColor="var(--tel-enamel-mid)" />
          </linearGradient>

          {/* Brushed champagne gold / antique brass cylinder gradient */}
          <linearGradient id={brassCylGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--tel-brass-mid)" />
            <stop offset="20%" stopColor="var(--tel-brass-rim)" />
            <stop offset="42%" stopColor="var(--tel-brass-light)" />
            <stop offset="76%" stopColor="var(--tel-brass-dark)" />
            <stop offset="100%" stopColor="var(--tel-brass-mid)" />
          </linearGradient>

          <linearGradient id={brassFlatGrad} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="var(--tel-brass-rim)" />
            <stop offset="38%" stopColor="var(--tel-brass-light)" />
            <stop offset="74%" stopColor="var(--tel-brass-mid)" />
            <stop offset="100%" stopColor="var(--tel-brass-dark)" />
          </linearGradient>

          <radialGradient id={brassKnobGrad} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="var(--tel-brass-rim)" />
            <stop offset="52%" stopColor="var(--tel-brass-light)" />
            <stop offset="100%" stopColor="var(--tel-brass-dark)" />
          </radialGradient>

          {/* Walnut / dark mauve 3/4-perspective tripod leg gradients */}
          <linearGradient id={tripodFrontGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--tel-tripod-light)" />
            <stop offset="45%" stopColor="var(--tel-tripod-mid)" />
            <stop offset="100%" stopColor="var(--tel-tripod-dark)" />
          </linearGradient>

          <linearGradient id={tripodMidGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--tel-tripod-mid)" />
            <stop offset="60%" stopColor="var(--tel-tripod-dark)" />
            <stop offset="100%" stopColor="var(--tel-tripod-light)" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id={tripodRearGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--tel-tripod-dark)" />
            <stop offset="100%" stopColor="var(--tel-tripod-mid)" stopOpacity="0.88" />
          </linearGradient>

          {/* Multi-layer optical objective lens refraction gradients */}
          <radialGradient id={lensBaseGrad} cx="42%" cy="34%" r="68%">
            <stop offset="0%" stopColor="var(--tel-lens-outer)" stopOpacity="0.95" />
            <stop offset="36%" stopColor="var(--tel-lens-mid)" stopOpacity="0.92" />
            <stop offset="72%" stopColor="var(--tel-lens-deep)" stopOpacity="0.96" />
            <stop offset="100%" stopColor="var(--tel-enamel-dark)" />
          </radialGradient>

          <linearGradient id={lensIridescentGrad} x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="var(--tel-lens-glint)" stopOpacity="0.72" />
            <stop offset="35%" stopColor="var(--tel-lens-rose)" stopOpacity="0.56" />
            <stop offset="70%" stopColor="var(--tel-lens-outer)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--tel-lens-deep)" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id={lensRimGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--tel-lens-glint)" stopOpacity="0.95" />
            <stop offset="45%" stopColor="var(--tel-lens-outer)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--tel-brass-rim)" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id={orbitGrad} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.06" />
            <stop offset="34%" stopColor="var(--decorative-gold)" stopOpacity="0.56" />
            <stop offset="72%" stopColor="var(--decorative-rose)" stopOpacity="0.44" />
            <stop offset="100%" stopColor="var(--decorative-lavender)" stopOpacity="0.08" />
          </linearGradient>

          {/* Soft translucent optical observation cone */}
          <linearGradient id={coneGrad} x1="0%" y1="65%" x2="100%" y2="25%">
            <stop offset="0%" stopColor="var(--tel-lens-outer)" stopOpacity="0.22" />
            <stop offset="42%" stopColor="var(--atmo-rose)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </linearGradient>

          <clipPath id={barrelClip}>
            <path d="M -44 -17.5 L 96 -23 L 96 23 L -44 17.5 Z" />
          </clipPath>

          <filter id={glowFilter} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ================= LAYER 1: BACKGROUND ATMOSPHERE & ORBITS ================= */}
        <ellipse
          cx="238"
          cy="204"
          rx="182"
          ry="148"
          fill={`url(#${haloGrad})`}
          className="motion-glow-breathe"
        />
        <ellipse cx="446" cy="96" rx="132" ry="96" fill={`url(#${skyAuroraGrad})`} />

        {/* Partial astronomical orbits framing the observatory */}
        <g opacity="0.72">
          <path
            d="M 52 146 A 244 134 -18 0 1 516 54"
            stroke={`url(#${orbitGrad})`}
            strokeWidth="1"
          />
          <path
            d="M 108 320 A 260 156 -22 0 1 540 162"
            stroke="var(--decorative-line-soft)"
            strokeWidth="0.9"
            strokeDasharray="4 6"
          />
          <path
            d="M 332 18 A 144 96 26 0 1 548 164"
            stroke="var(--decorative-line)"
            strokeWidth="0.75"
            strokeOpacity="0.48"
          />
        </g>

        {/* Distant ambient stardust (parallax depth layer) */}
        <g ref={stardustLayerRef}>
          {OBSERVATORY_STARDUST.map((star, idx) => (
            <circle
              key={idx}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill={rayToneColor(star.tone)}
              opacity={star.twinkle ? 0.85 : 0.48}
              className={star.twinkle ? `motion-twinkle-${star.twinkle}` : undefined}
            />
          ))}
        </g>

        {/* ================= LAYER 2: OBSERVATION CONE & CONSTELLATION CLUSTER ================= */}
        <path d="M 346 106 L 520 26 L 544 166 L 352 132 Z" fill={`url(#${coneGrad})`} />

        <g ref={constellationLayerRef}>
          {/* Asymmetric constellation edges */}
          <g>
            {TELESCOPE_CONSTELLATION_EDGES.map(([aIdx, bIdx], idx) => {
              const a = TELESCOPE_CONSTELLATION_NODES[aIdx];
              const b = TELESCOPE_CONSTELLATION_NODES[bIdx];
              if (!a || !b) return null;
              return (
                <line
                  key={idx}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={idx % 3 === 0 ? "var(--decorative-gold)" : "var(--decorative-lavender)"}
                  strokeWidth={idx < 5 ? "0.95" : "0.75"}
                  strokeOpacity={idx < 5 ? "0.62" : "0.42"}
                  strokeDasharray={idx % 4 === 3 ? "3 4" : undefined}
                />
              );
            })}
          </g>

          {/* 12 varied constellation nodes with synchronized arrival pulses */}
          <g>
            {TELESCOPE_CONSTELLATION_NODES.map((node, idx) => (
              <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
                <circle
                  ref={(el) => {
                    nodeRingRefs.current[idx] = el;
                  }}
                  cx="0"
                  cy="0"
                  r={node.r + 3}
                  stroke="var(--decorative-gold)"
                  strokeWidth="1.05"
                  fill="none"
                  style={{ opacity: 0 }}
                />

                {node.tier === "signature" ? (
                  <path
                    d="M 0 -7.6 C 0.7 -2 2 -0.7 7.6 0 C 2 0.7 0.7 2 0 7.6 C -0.7 2 -2 0.7 -7.6 0 C -2 -0.7 -0.7 -2 0 -7.6 Z"
                    fill="var(--decorative-gold)"
                    filter={`url(#${glowFilter})`}
                    className={node.twinkle ? `motion-twinkle-${node.twinkle}` : undefined}
                  />
                ) : node.tier === "primary" ? (
                  <>
                    <circle
                      cx="0"
                      cy="0"
                      r={node.r + 1.4}
                      fill="var(--codex-node-fill)"
                      stroke="var(--decorative-gold)"
                      strokeWidth="0.95"
                      className={node.twinkle ? `motion-twinkle-${node.twinkle}` : undefined}
                    />
                    <circle cx="0" cy="0" r="1.4" fill="var(--decorative-rose)" />
                  </>
                ) : (
                  <circle
                    cx="0"
                    cy="0"
                    r={node.r}
                    fill={
                      node.tier === "secondary"
                        ? "var(--decorative-rose)"
                        : "var(--decorative-lavender)"
                    }
                    opacity={node.tier === "secondary" ? 0.85 : 0.65}
                    className={node.twinkle ? `motion-twinkle-${node.twinkle}` : undefined}
                  />
                )}
              </g>
            ))}
          </g>

          {/* Translucent faceted celestial crystal accent balancing upper-right depth */}
          <g ref={crystalRef} transform="translate(514 132)" opacity="0.88">
            <polygon
              points="0,-13 8,0 0,-1.5"
              fill="var(--crystal-facet-4)"
              stroke="var(--crystal-edge)"
              strokeWidth="0.6"
            />
            <polygon
              points="0,-13 -8,0 0,-1.5"
              fill="var(--crystal-facet-2)"
              stroke="var(--crystal-edge)"
              strokeWidth="0.6"
            />
            <polygon
              points="0,13 8,0 0,-1.5"
              fill="var(--crystal-facet-1)"
              stroke="var(--crystal-edge)"
              strokeWidth="0.6"
            />
            <polygon
              points="0,13 -8,0 0,-1.5"
              fill="var(--crystal-facet-3)"
              stroke="var(--crystal-edge)"
              strokeWidth="0.6"
            />
          </g>
        </g>

        {/* Fine observation sightlines & traveling light pulses from lens -> constellation */}
        <g>
          {OBSERVATION_RAYS.map((ray, idx) => (
            <g key={ray.id}>
              <path
                ref={(el) => {
                  rayPathRefs.current[idx] = el;
                }}
                d={ray.d}
                stroke={rayToneColor(ray.tone)}
                strokeWidth="0.85"
                strokeOpacity="0.4"
                strokeDasharray="3 6"
              />
              <g
                ref={(el) => {
                  rayPulseRefs.current[idx] = el;
                }}
                style={{ opacity: 0 }}
              >
                <path
                  d="M 0 -3.4 L 2 0 L 0 3.4 L -2 0 Z"
                  fill={rayToneColor(ray.tone)}
                  filter={`url(#${glowFilter})`}
                />
              </g>
            </g>
          ))}
        </g>

        {/* ================= LAYER 3: GROUNDED TRIPOD & ALT-AZ MOUNT (STATIC) ================= */}
        {/* Diffuse feathered grounding shadow + soft leg-tip contact shadows */}
        <ellipse cx="212" cy="364" rx="134" ry="22" fill={`url(#${shadowGrad})`} />
        <ellipse cx="114" cy="366" rx="18" ry="4.5" fill="var(--tel-shadow)" opacity="0.52" />
        <ellipse cx="152" cy="351" rx="15" ry="3.8" fill="var(--tel-shadow)" opacity="0.4" />
        <ellipse cx="312" cy="364" rx="18" ry="4.5" fill="var(--tel-shadow)" opacity="0.54" />

        {/* Rear-Left Tripod Leg (furthest depth, slightly darker walnut/mauve) */}
        <g>
          <path
            d="M 204 236 L 214 238 L 157 347 L 149 345 Z"
            fill={`url(#${tripodRearGrad})`}
            stroke="var(--tel-tripod-dark)"
            strokeWidth="0.6"
          />
          {/* Brass lower leg ferrule & foot */}
          <path d="M 157 338 L 163 340 L 155 352 L 148 350 Z" fill={`url(#${brassFlatGrad})`} />
          {/* Mid-leg brass locking sleeve */}
          <path d="M 176 293 L 186 296 L 183 302 L 173 299 Z" fill={`url(#${brassFlatGrad})`} />
        </g>

        {/* Proportional Brass Triangular Spreader & Central Eyepiece Tray */}
        <g>
          {/* Rear spreader strut */}
          <line
            x1="178"
            y1="298"
            x2="213"
            y2="309"
            stroke="var(--tel-brass-dark)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="178"
            y1="297.3"
            x2="213"
            y2="308.3"
            stroke="var(--tel-brass-light)"
            strokeWidth="1"
            strokeLinecap="round"
          />
          {/* Front-left spreader strut */}
          <line
            x1="158"
            y1="304"
            x2="211"
            y2="311"
            stroke="var(--tel-brass-dark)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1="158"
            y1="303.2"
            x2="211"
            y2="310.2"
            stroke="var(--tel-brass-rim)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Front-right spreader strut */}
          <line
            x1="274"
            y1="306"
            x2="218"
            y2="311"
            stroke="var(--tel-brass-dark)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1="274"
            y1="305.2"
            x2="218"
            y2="310.2"
            stroke="var(--tel-brass-rim)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Central 3/4 elliptical brass tray hub */}
          <ellipse cx="214" cy="312" rx="22" ry="6.8" fill="var(--tel-tripod-dark)" opacity="0.5" />
          <ellipse
            cx="214"
            cy="310"
            rx="21"
            ry="6.2"
            fill={`url(#${brassFlatGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.9"
          />
          <ellipse
            cx="214"
            cy="309.2"
            rx="15"
            ry="3.9"
            fill="var(--tel-enamel-mid)"
            stroke="var(--tel-brass-rim)"
            strokeWidth="0.7"
          />
          <circle cx="214" cy="309" r="2.2" fill="var(--tel-brass-rim)" />
        </g>

        {/* Front-Left Tripod Leg (twin-spar beveled walnut wood + brass hardware) */}
        <g>
          <path
            d="M 203 236 L 213 241 L 122 362 L 111 359 Z"
            fill={`url(#${tripodMidGrad})`}
            stroke="var(--tel-tripod-dark)"
            strokeWidth="0.65"
          />
          {/* Sculpted inner chamfer highlight */}
          <line
            x1="206"
            y1="242"
            x2="117"
            y2="356"
            stroke="var(--tel-tripod-light)"
            strokeWidth="1.15"
            strokeOpacity="0.65"
          />
          {/* Brass spreader clamp & lower ferrule */}
          <path
            d="M 151 299 L 164 303 L 160 310 L 147 306 Z"
            fill={`url(#${brassFlatGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.6"
          />
          <path
            d="M 116 350 L 126 353 L 117 367 L 109 364 Z"
            fill={`url(#${brassFlatGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.65"
          />
        </g>

        {/* Front-Right Tripod Leg (closest foreground leg with crisp highlight & twin spar) */}
        <g>
          <path
            d="M 222 238 L 233 235 L 315 359 L 304 362 Z"
            fill={`url(#${tripodFrontGrad})`}
            stroke="var(--tel-tripod-dark)"
            strokeWidth="0.65"
          />
          {/* Reflective upper-left edge along foreground leg */}
          <line
            x1="227"
            y1="241"
            x2="309"
            y2="356"
            stroke="var(--tel-brass-rim)"
            strokeWidth="0.85"
            strokeOpacity="0.34"
          />
          {/* Brass spreader clamp */}
          <path
            d="M 267 303 L 280 299 L 284 306 L 271 310 Z"
            fill={`url(#${brassFlatGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.6"
          />
          {/* Tapered brass foot ferrule */}
          <path
            d="M 301 353 L 311 350 L 317 364 L 309 367 Z"
            fill={`url(#${brassFlatGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.65"
          />
        </g>

        {/* Tripod Apex Head, Azimuth Pedestal & Alt-Az Yoke Cradle */}
        <g>
          {/* Ambient occlusion shadow beneath apex collar */}
          <ellipse cx="216" cy="240" rx="23" ry="8" fill="var(--tel-tripod-dark)" opacity="0.62" />
          {/* Sculpted walnut/mauve apex crown */}
          <path
            d="M 196 229 C 196 224 236 224 236 229 L 234 240 C 234 245 198 245 198 240 Z"
            fill={`url(#${tripodFrontGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.8"
          />
          {/* Stepped brushed-brass azimuth bearing plate */}
          <ellipse
            cx="216"
            cy="227"
            rx="21"
            ry="6.6"
            fill={`url(#${brassFlatGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.9"
          />
          <ellipse
            cx="216"
            cy="225.8"
            rx="16"
            ry="4.5"
            fill="var(--tel-enamel-mid)"
            stroke="var(--tel-brass-rim)"
            strokeWidth="0.65"
          />

          {/* Vertical brushed-brass azimuth stem & degree collar */}
          <rect
            x="208"
            y="206"
            width="16"
            height="20"
            rx="2.5"
            fill={`url(#${brassFlatGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.8"
          />
          <line
            x1="212"
            y1="208"
            x2="212"
            y2="224"
            stroke="var(--tel-brass-rim)"
            strokeWidth="1.2"
            strokeOpacity="0.68"
          />
          {/* Azimuth slow-motion adjustment knob */}
          <line
            x1="224"
            y1="216"
            x2="236"
            y2="218"
            stroke="var(--tel-brass-dark)"
            strokeWidth="2.4"
          />
          <circle
            cx="239"
            cy="218.5"
            r="4.5"
            fill={`url(#${brassKnobGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.75"
          />

          {/* Sculpted U-shaped Altitude Yoke supporting the tube at pivot (216, 186) */}
          <path
            d="M 203 208 C 201 200 202 188 206 182 L 226 182 C 230 188 231 200 229 208 Z"
            fill={`url(#${brassFlatGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.85"
          />
          {/* Recessed inner shadow of the yoke fork */}
          <path
            d="M 209 205 L 209 188 L 223 188 L 223 205 Z"
            fill="var(--tel-enamel-dark)"
            opacity="0.45"
          />
          {/* Setting circle arc behind pivot */}
          <circle
            cx="216"
            cy="189"
            r="13.5"
            fill="none"
            stroke="var(--tel-brass-light)"
            strokeWidth="1.2"
            strokeDasharray="2 2.4"
            opacity="0.75"
          />
        </g>

        {/* ================= LAYER 4: PIVOTING OPTICAL TUBE ASSEMBLY (2.5D REFRACTOR) ================= */}
        <g
          ref={tubePivotRef}
          transform={`translate(${TELESCOPE_PIVOT.x} ${TELESCOPE_PIVOT.y}) rotate(${TELESCOPE_BASE_ANGLE})`}
        >
          {/* Ambient occlusion shadow cast onto the mounting cradle */}
          <ellipse cx="0" cy="18" rx="28" ry="6.5" fill="var(--tel-enamel-dark)" opacity="0.34" />

          {/* ---- A. Miniature Parallel Brass Finder Scope (Upper-Rear Barrel) ---- */}
          <g transform="translate(-8 -33)">
            {/* Twin mounting bracket stalks */}
            <path
              d="M -22 14 L -19 2 L -15 2 L -16 14 Z M 18 15 L 20 2 L 24 2 L 23 15 Z"
              fill={`url(#${brassFlatGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.6"
            />
            {/* Finder tube */}
            <rect
              x="-34"
              y="-3.5"
              width="72"
              height="7"
              rx="2"
              fill={`url(#${enamelGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.65"
            />
            {/* Finder brass rings & eyepiece/lens caps */}
            <rect x="-22" y="-4.5" width="5" height="9" rx="1" fill={`url(#${brassCylGrad})`} />
            <rect x="17" y="-4.5" width="5" height="9" rx="1" fill={`url(#${brassCylGrad})`} />
            <rect x="-39" y="-4.2" width="6" height="8.4" rx="1.4" fill={`url(#${brassCylGrad})`} />
            <rect x="36" y="-5" width="8" height="10" rx="1.5" fill={`url(#${brassCylGrad})`} />
            <ellipse
              cx="44"
              cy="0"
              rx="2.3"
              ry="4.5"
              fill={`url(#${lensBaseGrad})`}
              stroke="var(--tel-brass-rim)"
              strokeWidth="0.6"
            />
            {/* Tiny alignment thumbscrews */}
            <circle cx="-19.5" cy="-6.2" r="1.5" fill="var(--tel-brass-rim)" />
            <circle cx="19.5" cy="-6.2" r="1.5" fill="var(--tel-brass-rim)" />
          </g>

          {/* ---- B. Eyepiece, Star Diagonal & Focusing Drawtube (Rear-Left) ---- */}
          {/* 90-degree tilted eyepiece barrel rising subtly at the rear */}
          <g transform="translate(-119 -13) rotate(-18)">
            <rect
              x="-5.5"
              y="-18"
              width="11"
              height="19"
              rx="1.8"
              fill={`url(#${brassFlatGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.7"
            />
            {/* Deep plum eye-cup lip */}
            <path
              d="M -8 -21 C -8 -23 8 -23 8 -21 L 6.5 -15 L -6.5 -15 Z"
              fill="var(--tel-enamel-dark)"
              stroke="var(--tel-brass-light)"
              strokeWidth="0.65"
            />
            <ellipse
              cx="0"
              cy="-21.2"
              rx="7.2"
              ry="2.2"
              fill="var(--tel-lens-deep)"
              stroke="var(--tel-brass-rim)"
              strokeWidth="0.6"
            />
          </g>

          {/* Compact chamfered brass Star Diagonal Prism Housing */}
          <path
            d="M -126 -10 L -103 -10 L -103 10 L -119 10 L -126 3 Z"
            fill={`url(#${enamelGrad})`}
            stroke="var(--tel-brass-mid)"
            strokeWidth="0.9"
          />
          <line
            x1="-124"
            y1="2"
            x2="-117"
            y2="9"
            stroke="var(--tel-brass-rim)"
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />

          {/* Narrow Brushed-Brass Focusing Drawtube */}
          <rect
            x="-103"
            y="-9"
            width="43"
            height="18"
            fill={`url(#${brassCylGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.75"
          />
          {/* Fine optical focus calibration ticks */}
          <g stroke="var(--tel-brass-dark)" strokeWidth="0.7" opacity="0.65">
            <line x1="-94" y1="-5" x2="-94" y2="-1" />
            <line x1="-88" y1="-6" x2="-88" y2="-1" />
            <line x1="-82" y1="-5" x2="-82" y2="-1" />
            <line x1="-76" y1="-6" x2="-76" y2="-1" />
            <line x1="-70" y1="-5" x2="-70" y2="-1" />
          </g>

          {/* Stepped Brass Focuser Collar transitioning to Main Tube */}
          <path
            d="M -62 -11.5 L -44 -17.5 L -44 17.5 L -62 11.5 Z"
            fill={`url(#${brassCylGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.8"
          />
          <ellipse cx="-62" cy="0" rx="4.2" ry="11.5" fill="var(--tel-brass-dark)" opacity="0.48" />

          {/* Knurled Dual Rack-and-Pinion Focusing Knob below focuser */}
          <g transform="translate(-78 13)">
            <rect x="-4" y="-5" width="8" height="6" fill="var(--tel-brass-dark)" rx="1" />
            <circle
              cx="0"
              cy="4"
              r="7.4"
              fill={`url(#${brassKnobGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.85"
            />
            <circle
              cx="0"
              cy="4"
              r="4.2"
              fill="var(--tel-enamel-mid)"
              stroke="var(--tel-brass-rim)"
              strokeWidth="0.7"
            />
            <circle cx="0" cy="4" r="1.4" fill="var(--tel-brass-rim)" />
          </g>

          {/* ---- C. Main Tapered Optical Tube (Deep Plum Enamel) ---- */}
          <path
            d="M -44 -17.5 L 96 -23 L 96 23 L -44 17.5 Z"
            fill={`url(#${enamelGrad})`}
            stroke="var(--tel-enamel-dark)"
            strokeWidth="0.85"
          />

          {/* Continuous crisp upper-barrel pearl/champagne specular reflection line */}
          <path
            d="M -42 -11.5 L 94 -16.2"
            stroke="var(--tel-lens-glint)"
            strokeWidth="1.25"
            strokeOpacity="0.42"
            strokeLinecap="round"
          />
          {/* Subtle lower-barrel reflected atmospheric mauve bounce */}
          <path
            d="M -40 13.5 L 93 17.5"
            stroke="var(--decorative-rose)"
            strokeWidth="0.9"
            strokeOpacity="0.32"
            strokeLinecap="round"
          />

          {/* Subtle Engraved Celestial Constellation & Astronomical Markings on Main Barrel */}
          <g clipPath={`url(#${barrelClip})`} opacity="0.78">
            <path
              d="M 28 -5 L 44 -10 L 62 -3 L 78 -8 M 44 -10 L 54 5 L 72 8"
              stroke="var(--tel-engraving)"
              strokeWidth="0.8"
              fill="none"
            />
            <circle cx="28" cy="-5" r="1.2" fill="var(--tel-brass-rim)" opacity="0.78" />
            <circle cx="44" cy="-10" r="1.4" fill="var(--tel-brass-rim)" opacity="0.85" />
            <circle cx="62" cy="-3" r="1.2" fill="var(--tel-brass-rim)" opacity="0.75" />
            <circle cx="78" cy="-8" r="1.1" fill="var(--tel-brass-rim)" opacity="0.7" />
            <circle cx="54" cy="5" r="1.2" fill="var(--tel-brass-rim)" opacity="0.72" />
            <circle cx="72" cy="8" r="1.1" fill="var(--tel-brass-rim)" opacity="0.65" />
            {/* Tiny engraved 4-point celestial compass emblem on barrel */}
            <path
              d="M 44 -13.6 L 44.7 -10.7 L 47.6 -10 L 44.7 -9.3 L 44 -6.4 L 43.3 -9.3 L 40.4 -10 L 43.3 -10.7 Z"
              fill="var(--tel-brass-rim)"
              opacity="0.78"
            />
          </g>

          {/* Rear Brass Accent Ring */}
          <path
            d="M -46 -18.2 L -38 -18.5 L -38 18.5 L -46 18.2 Z"
            fill={`url(#${brassCylGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.7"
          />

          {/* Twin Sculpted Brass Mounting Saddle Rings + Dovetail Bracket */}
          <g>
            {/* Dovetail rail connecting rings directly to the yoke pivot */}
            <rect
              x="-24"
              y="14"
              width="48"
              height="6.5"
              rx="1.8"
              fill={`url(#${brassFlatGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.75"
            />
            {/* Rear clamp ring */}
            <path
              d="M -22 -19.4 C -19 -19.4 -16 -19.4 -14 -19.4 L -14 19.4 C -16 19.4 -19 19.4 -22 19.4 Z"
              fill={`url(#${brassCylGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.75"
            />
            {/* Front clamp ring */}
            <path
              d="M 14 -20.8 C 17 -20.8 20 -20.8 22 -20.8 L 22 20.8 C 20 20.8 17 20.8 14 20.8 Z"
              fill={`url(#${brassCylGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.75"
            />
            {/* Central brass altitude pivot bolt (exact mechanical anchor) */}
            <circle
              cx="0"
              cy="17"
              r="5.6"
              fill={`url(#${brassKnobGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.85"
            />
            <circle cx="0" cy="17" r="2.2" fill="var(--tel-enamel-dark)" />
          </g>

          {/* ---- D. Stepped Objective Collar & Wider Dew Shield (Front-Right) ---- */}
          {/* Ambient occlusion shadow behind dew shield step */}
          <rect x="91" y="-23" width="5" height="46" fill="var(--tel-enamel-dark)" opacity="0.45" />
          {/* Brushed champagne gold collar ring */}
          <path
            d="M 94 -24.5 L 104 -25.8 L 104 25.8 L 94 24.5 Z"
            fill={`url(#${brassCylGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.8"
          />

          {/* Wider Deep Plum Enamel Dew Shield */}
          <path
            d="M 103 -25.8 L 146 -26.8 L 146 26.8 L 103 25.8 Z"
            fill={`url(#${dewEnamelGrad})`}
            stroke="var(--tel-enamel-dark)"
            strokeWidth="0.85"
          />
          {/* Crisp dew shield top highlight & brass accent stripe */}
          <line
            x1="106"
            y1="-18.5"
            x2="143"
            y2="-19.2"
            stroke="var(--tel-lens-glint)"
            strokeWidth="1.4"
            strokeOpacity="0.48"
            strokeLinecap="round"
          />
          <line
            x1="112"
            y1="-25.8"
            x2="112"
            y2="25.8"
            stroke="var(--tel-brass-light)"
            strokeWidth="1.2"
            strokeOpacity="0.72"
          />

          {/* Polished Front Champagne-Gold Objective Bezel */}
          <path
            d="M 142 -27.4 L 151 -27.4 L 151 27.4 L 142 27.4 Z"
            fill={`url(#${brassCylGrad})`}
            stroke="var(--tel-brass-dark)"
            strokeWidth="0.8"
          />

          {/* ---- E. OBJECTIVE LENS — MULTI-LAYER OPTICAL FOCAL POINT ---- */}
          <g transform="translate(151 0)">
            {/* Outer 3/4 elliptical brass retaining lip */}
            <ellipse
              cx="0"
              cy="0"
              rx="11.5"
              ry="27.4"
              fill={`url(#${brassFlatGrad})`}
              stroke="var(--tel-brass-dark)"
              strokeWidth="0.9"
            />
            {/* Deep recessed optical barrel interior (gives true hollow tube depth) */}
            <ellipse cx="0.6" cy="0" rx="9.2" ry="24.2" fill="var(--tel-enamel-dark)" />
            {/* Inner concentric optical glass element */}
            <ellipse
              cx="1.2"
              cy="0"
              rx="8.3"
              ry="22.4"
              fill={`url(#${lensBaseGrad})`}
              stroke={`url(#${lensRimGrad})`}
              strokeWidth="1.05"
            />
            {/* Lavender, amethyst & dusty-rose refractive coating layer */}
            <ellipse cx="1.5" cy="0" rx="7.3" ry="19.6" fill={`url(#${lensIridescentGrad})`} />
            {/* Concentric optical meniscus ring */}
            <ellipse
              cx="1.4"
              cy="0"
              rx="5.2"
              ry="14.2"
              fill="none"
              stroke="var(--tel-lens-glint)"
              strokeWidth="0.65"
              strokeOpacity="0.45"
            />

            {/* Moving curved optical highlights + small reflected star inside the lens */}
            <g ref={lensGlintRef}>
              <path
                d="M -1.5 -16 C 3.4 -13.5 5.4 -6.5 4.8 1.5"
                stroke="var(--tel-lens-glint)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeOpacity="0.84"
                fill="none"
              />
              <path
                d="M -3.2 8.5 C -1.4 13.4 1.6 15.8 3.6 14.2"
                stroke="var(--tel-lens-rose)"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeOpacity="0.78"
                fill="none"
              />
              {/* Crisp 4-point star reflection inside the curved objective glass */}
              <path
                d="M 2.2 -12.6 C 2.5 -10.5 3.4 -9.6 5.5 -9.3 C 3.4 -9 2.5 -8.1 2.2 -6 C 1.9 -8.1 1 -9 -1.1 -9.3 C 1 -9.6 1.9 -10.5 2.2 -12.6 Z"
                fill="var(--tel-lens-glint)"
                filter={`url(#${glowFilter})`}
              />
            </g>

            {/* Subtle optical diffraction rim glow along the upper-right glass edge */}
            <path
              d="M 3.6 -21.2 A 9.2 22.8 0 0 1 7.8 9.2"
              stroke="var(--tel-lens-glint)"
              strokeWidth="0.95"
              strokeOpacity="0.68"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
