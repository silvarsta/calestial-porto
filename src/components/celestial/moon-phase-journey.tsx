"use client";

import { useEffect, useId, useRef } from "react";

// Gentle quadratic Bezier lunar orbit in 960x190 canonical SVG space (apex at center Full Moon)
const ORBIT_P0 = { x: 48, y: 126 };
const ORBIT_P1 = { x: 480, y: 42 };
const ORBIT_P2 = { x: 912, y: 126 };
const ORBIT_PATH_D = `M ${ORBIT_P0.x} ${ORBIT_P0.y} Q ${ORBIT_P1.x} ${ORBIT_P1.y} ${ORBIT_P2.x} ${ORBIT_P2.y}`;

function pointOnOrbit(t: number): { readonly x: number; readonly y: number } {
  const mt = 1 - t;
  return {
    x: mt * mt * ORBIT_P0.x + 2 * mt * t * ORBIT_P1.x + t * t * ORBIT_P2.x,
    y: mt * mt * ORBIT_P0.y + 2 * mt * t * ORBIT_P1.y + t * t * ORBIT_P2.y,
  };
}

type LunarPhaseKey =
  "new" | "waxing-crescent" | "first-quarter" | "full" | "last-quarter" | "waning-crescent";

interface MoonNode {
  readonly id: string;
  readonly t: number;
  readonly radius: number;
  readonly phase: LunarPhaseKey;
}

// 7 astronomically ordered phases along the exact orbital curve (diameter 28 -> 38 -> 52 -> 92 -> 52 -> 38 -> 28)
const MOON_NODES: readonly MoonNode[] = [
  { id: "m1", t: 0.06, radius: 14, phase: "new" },
  { id: "m2", t: 0.2, radius: 19, phase: "waxing-crescent" },
  { id: "m3", t: 0.34, radius: 26, phase: "first-quarter" },
  { id: "m4", t: 0.5, radius: 46, phase: "full" },
  { id: "m5", t: 0.66, radius: 26, phase: "last-quarter" },
  { id: "m6", t: 0.8, radius: 19, phase: "waning-crescent" },
  { id: "m7", t: 0.94, radius: 14, phase: "new" },
];

// Computes the dark shadow overlay path over the shared lunar texture to form each phase cleanly
function buildShadowPath(r: number, phase: LunarPhaseKey): string | null {
  switch (phase) {
    case "full":
      return null;
    case "new":
      return `M 0 ${-r} A ${r} ${r} 0 1 1 0 ${r} A ${r} ${r} 0 1 1 0 ${-r} Z`;
    case "waxing-crescent":
      // Lit crescent on right -> shadow covers left + inner right curve
      return `M 0 ${-r} A ${r} ${r} 0 1 0 0 ${r} A ${r * 0.52} ${r} 0 1 0 0 ${-r} Z`;
    case "first-quarter":
      // Lit right half -> shadow covers left half
      return `M 0 ${-r} A ${r} ${r} 0 1 0 0 ${r} Z`;
    case "last-quarter":
      // Lit left half -> shadow covers right half
      return `M 0 ${-r} A ${r} ${r} 0 1 1 0 ${r} Z`;
    case "waning-crescent":
      // Lit crescent on left -> shadow covers right + inner left curve
      return `M 0 ${-r} A ${r} ${r} 0 1 1 0 ${r} A ${r * 0.52} ${r} 0 1 1 0 ${-r} Z`;
  }
}

export function MoonPhaseJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<SVGPathElement>(null);
  const travelerRef = useRef<SVGCircleElement>(null);
  const rimRefs = useRef<(SVGCircleElement | null)[]>([]);

  const orbitGrad = useId();
  const haloGrad = useId();
  const glowFilter = useId();
  const baseId = useId();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    let rafId = 0;
    let lastNow = performance.now();
    let elapsed = 0;
    const cycleSec = 22;

    const tick = (now: number) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      const paused =
        document.hidden || !inView || document.documentElement.dataset.motion === "paused";
      if (!paused && orbitRef.current && travelerRef.current) {
        elapsed += dt;
        const len = orbitRef.current.getTotalLength();
        if (len > 40) {
          const t = (elapsed % cycleSec) / cycleSec;
          const pt = orbitRef.current.getPointAtLength(t * len);
          const fade = t < 0.08 ? t / 0.08 : t > 0.92 ? (1 - t) / 0.08 : 1;

          travelerRef.current.setAttribute("cx", pt.x.toFixed(1));
          travelerRef.current.setAttribute("cy", pt.y.toFixed(1));
          travelerRef.current.style.opacity = (0.95 * fade).toFixed(2);

          // Softly illuminate each moon rim as the golden traveling light passes near it
          MOON_NODES.forEach((node, idx) => {
            const rim = rimRefs.current[idx];
            if (!rim) return;
            const dist = Math.abs(t - node.t);
            const boost = dist < 0.09 ? 1 - dist / 0.09 : 0;
            rim.style.strokeOpacity = (0.54 + boost * 0.44).toFixed(2);
            rim.style.strokeWidth = (0.95 + boost * 0.8).toFixed(2);
          });
        }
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
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto my-2 w-[92%] max-w-[920px] select-none sm:my-4"
    >
      <svg
        focusable="false"
        viewBox="0 0 960 186"
        fill="none"
        className="block h-[126px] w-full overflow-visible sm:h-[164px] lg:h-[186px]"
      >
        <defs>
          <linearGradient id={orbitGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
            <stop offset="14%" stopColor="var(--decorative-gold)" stopOpacity="0.58" />
            <stop offset="50%" stopColor="var(--decorative-gold)" stopOpacity="0.82" />
            <stop offset="86%" stopColor="var(--decorative-gold)" stopOpacity="0.58" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0" />
          </linearGradient>

          <radialGradient id={haloGrad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--atmo-rose)" stopOpacity="0.72" />
            <stop offset="55%" stopColor="var(--atmo-lavender)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          <filter id={glowFilter} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {MOON_NODES.map((node) => (
            <clipPath key={node.id} id={`${baseId}-${node.id}`}>
              <circle cx="0" cy="0" r={node.radius} />
            </clipPath>
          ))}
        </defs>

        {/* Soft ambient halo behind central Full Moon */}
        <ellipse
          cx="480"
          cy="84"
          rx="168"
          ry="82"
          fill={`url(#${haloGrad})`}
          className="motion-glow-breathe"
        />

        {/* Subtle offset dotted orbital echo */}
        <path
          d="M 110 132 Q 480 56 850 132"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.75"
          strokeDasharray="3 7"
        />

        {/* Primary Golden Lunar Orbit (placed cleanly behind moons) */}
        <path ref={orbitRef} d={ORBIT_PATH_D} stroke={`url(#${orbitGrad})`} strokeWidth="0.95" />

        {/* Traveling Golden Light strictly on the lunar orbit */}
        <circle
          ref={travelerRef}
          cx="480"
          cy="84"
          r="2.6"
          fill="var(--decorative-gold)"
          filter={`url(#${glowFilter})`}
          style={{ opacity: 0 }}
        />

        {/* 7 Illustrated Lunar Phases locked directly onto exact orbital curve coordinates */}
        {MOON_NODES.map((node, idx) => {
          const pt = pointOnOrbit(node.t);
          const shadowD = buildShadowPath(node.radius, node.phase);
          const r = node.radius;

          return (
            <g key={node.id} transform={`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`}>
              {/* Background knockout disc so orbital line never pierces through the moon */}
              <circle cx="0" cy="0" r={r + 1.5} fill="var(--background)" />

              {/* Shared high-detail lunar surface texture masked to exact circle */}
              <g clipPath={`url(#${baseId}-${node.id})`}>
                <image
                  href="/images/celestial/hero-pearl-moon.webp"
                  x={-r * 1.18}
                  y={-r * 1.18}
                  width={r * 2.36}
                  height={r * 2.36}
                  preserveAspectRatio="xMidYMid slice"
                />
                {shadowD ? (
                  <path
                    d={shadowD}
                    fill="var(--illus-moon-shadow)"
                    fillOpacity={node.phase === "new" ? "0.78" : "0.72"}
                  />
                ) : null}
              </g>

              {/* Subtle antique/champagne gold rim (boosted smoothly when traveling light passes) */}
              <circle
                ref={(el) => {
                  rimRefs.current[idx] = el;
                }}
                cx="0"
                cy="0"
                r={r}
                stroke="var(--decorative-gold)"
                strokeWidth={node.phase === "full" ? "1.15" : "0.95"}
                strokeOpacity={node.phase === "full" ? "0.74" : "0.56"}
              />
            </g>
          );
        })}

        {/* Restrained celestial dust & diamond accents */}
        <path
          d="M 294 58 C 294.4 61.6 296 63.2 299.6 63.6 C 296 64 294.4 65.6 294 69.2 C 293.6 65.6 292 64 288.4 63.6 C 292 63.2 293.6 61.6 294 58 Z"
          fill="var(--decorative-gold)"
          className="motion-twinkle-a"
        />
        <path
          d="M 668 56 C 668.4 59.6 670 61.2 673.6 61.6 C 670 62 668.4 63.6 668 67.2 C 667.6 63.6 666 62 662.4 61.6 C 666 61.2 667.6 59.6 668 56 Z"
          fill="var(--decorative-gold)"
          className="motion-twinkle-b"
        />
        <circle
          cx="388"
          cy="136"
          r="1.4"
          fill="var(--decorative-rose)"
          className="motion-twinkle-c"
        />
        <circle
          cx="572"
          cy="134"
          r="1.4"
          fill="var(--decorative-lavender)"
          className="motion-twinkle-a"
        />
      </svg>
    </div>
  );
}
