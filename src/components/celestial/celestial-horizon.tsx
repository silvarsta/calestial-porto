"use client";

import { useEffect, useId, useRef } from "react";

// Shared canonical planetary horizon curve extending cleanly beyond both viewport edges
const HORIZON_CURVE_D = "M -60 248 Q 720 74 1500 248";
const PLANET_FILL_D = "M -60 248 Q 720 74 1500 248 L 1500 340 L -60 340 Z";
const TRAVEL_PATH_D = "M 40 202 Q 720 44 1400 202";

// Deterministic sparse starfield avoiding center safe zone
const DISTANT_STARS = [
  { x: 96, y: 64, r: 1.2, twinkle: "a" },
  { x: 168, y: 112, r: 1.5, twinkle: null },
  { x: 242, y: 46, r: 1.1, twinkle: null, desktopOnly: true },
  { x: 314, y: 92, r: 1.7, twinkle: "b" },
  { x: 398, y: 58, r: 1.1, twinkle: null, desktopOnly: true },
  { x: 472, y: 104, r: 1.3, twinkle: null },
  { x: 564, y: 68, r: 1.0, twinkle: null, desktopOnly: true },
  { x: 874, y: 62, r: 1.2, twinkle: null, desktopOnly: true },
  { x: 952, y: 98, r: 1.6, twinkle: "c" },
  { x: 1044, y: 54, r: 1.1, twinkle: null, desktopOnly: true },
  { x: 1118, y: 124, r: 1.4, twinkle: "a" },
  { x: 1268, y: 138, r: 1.3, twinkle: null },
  { x: 1356, y: 76, r: 1.6, twinkle: "b" },
  { x: 204, y: 158, r: 1.2, twinkle: null, desktopOnly: true },
  { x: 644, y: 48, r: 1.1, twinkle: null, desktopOnly: true },
  { x: 786, y: 44, r: 1.2, twinkle: "c", desktopOnly: true },
] as const;

// Subtle signature-inspired SO decorative constellation on the upper-right sky
const SIGNATURE_STARS = [
  { x: 1168, y: 48, r: 1.9 },
  { x: 1142, y: 68, r: 1.6 },
  { x: 1172, y: 86, r: 2.1 },
  { x: 1152, y: 110, r: 1.7 },
  { x: 1218, y: 66, r: 2.2 },
  { x: 1248, y: 82, r: 1.7 },
  { x: 1226, y: 106, r: 1.8 },
] as const;

export function CelestialHorizon() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const horizonPathRef = useRef<SVGPathElement>(null);
  const travelPathRef = useRef<SVGPathElement>(null);
  const starGroupRef = useRef<SVGGElement>(null);
  const trailLineRef = useRef<SVGLineElement>(null);
  const rimGlintRef = useRef<SVGCircleElement>(null);
  const parallaxRef = useRef<SVGGElement>(null);

  const planetClip = useId();
  const surfaceGrad = useId();
  const atmoLeftGrad = useId();
  const atmoRightGrad = useId();
  const rimGrad = useId();
  const outerGlowGrad = useId();
  const grainPattern = useId();
  const glowFilter = useId();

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
      if (!finePointer || prefersReduced || document.documentElement.dataset.motion === "paused") {
        return;
      }
      const r = wrap.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      pxTarget = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4;
      pyTarget = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3;
    };
    const onLeave = () => {
      pxTarget = 0;
      pyTarget = 0;
    };

    if (finePointer && !prefersReduced) {
      wrap.addEventListener("pointermove", onMove, { passive: true });
      wrap.addEventListener("pointerleave", onLeave, { passive: true });
    }

    // Place deterministic static position for reduced-motion / initial frame
    const placeAlongPaths = (elapsed: number) => {
      if (travelPathRef.current && starGroupRef.current) {
        const len = travelPathRef.current.getTotalLength();
        if (len > 40) {
          const t = (0.64 + elapsed / 28) % 1;
          const pt = travelPathRef.current.getPointAtLength(t * len);
          const prevPt = travelPathRef.current.getPointAtLength(Math.max(0, t * len - 28));
          const fade = t < 0.1 ? t / 0.1 : t > 0.9 ? (1 - t) / 0.1 : 1;

          starGroupRef.current.setAttribute(
            "transform",
            `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`
          );
          starGroupRef.current.style.opacity = (0.95 * fade).toFixed(2);

          if (trailLineRef.current) {
            trailLineRef.current.setAttribute("x1", prevPt.x.toFixed(1));
            trailLineRef.current.setAttribute("y1", prevPt.y.toFixed(1));
            trailLineRef.current.setAttribute("x2", pt.x.toFixed(1));
            trailLineRef.current.setAttribute("y2", pt.y.toFixed(1));
            trailLineRef.current.style.opacity = (0.58 * fade).toFixed(2);
          }
        }
      }

      if (horizonPathRef.current && rimGlintRef.current) {
        const len = horizonPathRef.current.getTotalLength();
        if (len > 40) {
          const t = (0.35 + elapsed / 24) % 1;
          const pt = horizonPathRef.current.getPointAtLength(t * len);
          const fade = t < 0.14 ? t / 0.14 : t > 0.86 ? (1 - t) / 0.14 : 1;
          rimGlintRef.current.setAttribute("cx", pt.x.toFixed(1));
          rimGlintRef.current.setAttribute("cy", pt.y.toFixed(1));
          rimGlintRef.current.style.opacity = (0.85 * fade).toFixed(2);
        }
      }
    };

    placeAlongPaths(0);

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
      const paused =
        document.hidden || !inView || document.documentElement.dataset.motion === "paused";
      if (!paused) {
        elapsed += dt;
        placeAlongPaths(elapsed);

        if (parallaxRef.current) {
          pxCur += (pxTarget - pxCur) * 0.06;
          pyCur += (pyTarget - pyCur) * 0.06;
          parallaxRef.current.setAttribute(
            "transform",
            `translate(${pxCur.toFixed(2)} ${pyCur.toFixed(2)})`
          );
        }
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
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden select-none"
    >
      <svg
        focusable="false"
        viewBox="0 0 1440 300"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        className="block h-[175px] w-full sm:h-[235px] lg:h-[295px]"
      >
        <defs>
          <clipPath id={planetClip}>
            <path d={PLANET_FILL_D} />
          </clipPath>

          {/* Subtle procedural surface grain pattern for planetary texture */}
          <pattern id={grainPattern} width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="7" r="0.7" fill="var(--horizon-band)" />
            <circle cx="19" cy="14" r="0.6" fill="var(--horizon-band)" />
            <circle cx="27" cy="24" r="0.8" fill="var(--horizon-band)" />
            <circle cx="11" cy="27" r="0.55" fill="var(--horizon-band)" />
          </pattern>

          {/* Layer 2 & 5: Overlapping atmospheric sunrise/twilight gradients */}
          <radialGradient id={atmoLeftGrad} cx="50%" cy="62%" r="54%">
            <stop offset="0%" stopColor="var(--horizon-atmo-b)" />
            <stop offset="56%" stopColor="var(--horizon-atmo-a)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--horizon-atmo-b)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={atmoRightGrad} cx="50%" cy="55%" r="52%">
            <stop offset="0%" stopColor="var(--horizon-atmo-a)" />
            <stop offset="52%" stopColor="var(--horizon-rim-highlight)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--horizon-atmo-a)" stopOpacity="0" />
          </radialGradient>

          {/* Layer 3: Directional planetary curvature shading */}
          <linearGradient id={surfaceGrad} x1="58%" y1="0%" x2="48%" y2="100%">
            <stop offset="0%" stopColor="var(--horizon-surface-top)" />
            <stop offset="48%" stopColor="var(--horizon-surface-mid)" />
            <stop offset="100%" stopColor="var(--horizon-surface-deep)" />
          </linearGradient>

          {/* Layer 4: Illuminated atmospheric rim with off-center sunrise highlight */}
          <linearGradient id={rimGrad} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--horizon-rim)" stopOpacity="0.12" />
            <stop offset="28%" stopColor="var(--horizon-rim)" stopOpacity="0.62" />
            <stop offset="66%" stopColor="var(--horizon-rim-highlight)" stopOpacity="0.96" />
            <stop offset="86%" stopColor="var(--horizon-rim)" stopOpacity="0.58" />
            <stop offset="100%" stopColor="var(--horizon-rim)" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id={outerGlowGrad} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--horizon-atmo-b)" stopOpacity="0" />
            <stop offset="35%" stopColor="var(--horizon-atmo-b)" stopOpacity="0.55" />
            <stop offset="68%" stopColor="var(--horizon-atmo-a)" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--horizon-atmo-b)" stopOpacity="0" />
          </linearGradient>

          <filter id={glowFilter} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Layer 2 & 5: Soft Celestial Atmosphere & Horizon Aurora Diffusion */}
        <ellipse
          cx="520"
          cy="176"
          rx="480"
          ry="120"
          fill={`url(#${atmoLeftGrad})`}
          className="motion-glow-breathe"
        />
        <ellipse
          cx="960"
          cy="168"
          rx="420"
          ry="108"
          fill={`url(#${atmoRightGrad})`}
          className="motion-glow-breathe"
        />

        {/* Layer 1 & 7: Distant Starfield + Subtle Signature SO Constellation (subtle desktop parallax) */}
        <g ref={parallaxRef}>
          {DISTANT_STARS.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={idx % 3 === 0 ? "var(--horizon-star-secondary)" : "var(--horizon-star-primary)"}
              opacity={s.twinkle ? 0.85 : 0.56}
              className={[
                s.twinkle ? `motion-twinkle-${s.twinkle}` : "",
                "desktopOnly" in s && s.desktopOnly ? "hidden sm:block" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            />
          ))}

          {/* Signature SO decorative constellation on upper-right sky */}
          <g className="hidden sm:block">
            <g stroke="var(--horizon-constellation-line)" strokeWidth="0.75" strokeLinecap="round">
              <line x1="1168" y1="48" x2="1142" y2="68" />
              <line x1="1142" y1="68" x2="1172" y2="86" />
              <line x1="1172" y1="86" x2="1152" y2="110" />
              <line x1="1218" y1="66" x2="1248" y2="82" />
              <line x1="1248" y1="82" x2="1226" y2="106" />
              <line x1="1226" y1="106" x2="1218" y2="66" strokeDasharray="2 4" />
            </g>
            {SIGNATURE_STARS.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r={pt.r}
                fill={
                  idx === 2 || idx === 4
                    ? "var(--horizon-star-secondary)"
                    : "var(--horizon-star-primary)"
                }
                className={idx === 4 ? "motion-twinkle-a" : undefined}
              />
            ))}
          </g>

          {/* Two delicate four-point focal stars */}
          <path
            d="M 278 122 C 278.5 127 280.6 129.1 285.6 129.6 C 280.6 130.1 278.5 132.2 278 137.2 C 277.5 132.2 275.4 130.1 270.4 129.6 C 275.4 129.1 277.5 127 278 122 Z"
            fill="var(--horizon-star-primary)"
            filter={`url(#${glowFilter})`}
            className="motion-twinkle-b"
          />
          <path
            d="M 1032 104 C 1032.4 108 1034.1 109.7 1038.1 110.1 C 1034.1 110.5 1032.4 112.2 1032 116.2 C 1031.6 112.2 1029.9 110.5 1025.9 110.1 C 1029.9 109.7 1031.6 108 1032 104 Z"
            fill="var(--horizon-star-secondary)"
            className="motion-twinkle-c"
          />
        </g>

        {/* Layer 6: Traveling Star along parallel horizon trajectory */}
        <path ref={travelPathRef} d={TRAVEL_PATH_D} stroke="none" />
        <line
          ref={trailLineRef}
          x1="900"
          y1="140"
          x2="928"
          y2="146"
          stroke="var(--horizon-rim-highlight)"
          strokeWidth="1.25"
          strokeLinecap="round"
          style={{ opacity: 0 }}
        />
        <g ref={starGroupRef} transform="translate(928 146)" style={{ opacity: 0.9 }}>
          <circle cx="0" cy="0" r="4.8" fill="var(--horizon-atmo-a)" opacity="0.65" />
          <path
            d="M 0 -6.4 C 0.6 -2 2 -0.6 6.4 0 C 2 0.6 0.6 2 0 6.4 C -0.6 2 -2 0.6 -6.4 0 C -2 -0.6 -0.6 -2 0 -6.4 Z"
            fill="var(--horizon-star-primary)"
            filter={`url(#${glowFilter})`}
          />
        </g>

        {/* Layer 4 (outer scatter): Broad low-opacity atmospheric scattering halo */}
        <path
          d={HORIZON_CURVE_D}
          stroke={`url(#${outerGlowGrad})`}
          strokeWidth="22"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Layer 3: Curved Planetary Surface with atmospheric bands & subtle grain texture */}
        <path d={PLANET_FILL_D} fill={`url(#${surfaceGrad})`} />
        <g clipPath={`url(#${planetClip})`}>
          <rect x="-60" y="120" width="1560" height="220" fill={`url(#${grainPattern})`} />
          {/* Low-contrast planetary atmospheric bands */}
          <path
            d="M -60 278 Q 720 112 1500 278"
            stroke="var(--horizon-band)"
            strokeWidth="14"
            fill="none"
          />
          <path
            d="M -60 314 Q 720 156 1500 314"
            stroke="var(--horizon-band)"
            strokeWidth="10"
            opacity="0.65"
            fill="none"
          />
          {/* Soft off-center sunrise falloff inside upper planetary dome */}
          <ellipse cx="940" cy="184" rx="310" ry="52" fill="var(--horizon-atmo-a)" opacity="0.34" />
        </g>

        {/* Layer 4 (rim lines): Thin illuminated primary rim + secondary inner atmospheric line + traveling glint */}
        <path
          ref={horizonPathRef}
          d={HORIZON_CURVE_D}
          stroke={`url(#${rimGrad})`}
          strokeWidth="1.5"
        />
        <path
          d="M -60 256 Q 720 82 1500 256"
          stroke="var(--horizon-rim)"
          strokeWidth="0.75"
          strokeOpacity="0.32"
        />
        <circle
          ref={rimGlintRef}
          cx="720"
          cy="161"
          r="2.6"
          fill="var(--horizon-rim-highlight)"
          filter={`url(#${glowFilter})`}
          style={{ opacity: 0.7 }}
        />
      </svg>
    </div>
  );
}
