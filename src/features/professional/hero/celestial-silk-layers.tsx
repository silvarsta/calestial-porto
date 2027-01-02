"use client";

import { useEffect, useId, useRef } from "react";

interface CelestialSilkLayerProps {
  readonly variant: "rear" | "front";
  readonly pointerRef?: React.RefObject<{ x: number; y: number }>;
  readonly className?: string;
}

// Sculpted organic organza silhouettes: zero blunt rectangular ends, natural pinch-and-bloom drapery
function buildRearBillowD(w1: number, w2: number): string {
  return [
    `M 538 ${(74 + w1 * 5).toFixed(1)}`,
    `C 464 ${(104 + w2 * 8).toFixed(1)} 414 ${(172 - w1 * 8).toFixed(1)} 338 ${(242 + w2 * 7).toFixed(1)}`,
    `C 256 ${(318 + w1 * 9).toFixed(1)} 148 ${(334 - w2 * 8).toFixed(1)} 44 ${(396 + w1 * 6).toFixed(1)}`,
    `C 18 ${(412 + w2 * 4).toFixed(1)} -10 ${(424 - w1 * 3).toFixed(1)} -32 ${(434 + w2 * 2).toFixed(1)}`,
    `C 22 ${(430 - w1 * 4).toFixed(1)} 88 ${(426 + w2 * 7).toFixed(1)} 178 ${(392 - w1 * 7).toFixed(1)}`,
    `C 286 ${(352 + w2 * 9).toFixed(1)} 394 ${(334 - w1 * 8).toFixed(1)} 468 ${(252 + w2 * 8).toFixed(1)}`,
    `C 518 ${(196 - w1 * 6).toFixed(1)} 544 ${(130 + w2 * 5).toFixed(1)} 538 ${(74 + w1 * 5).toFixed(1)}`,
    "Z",
  ].join(" ");
}

function buildRearVeilD(w1: number, w2: number): string {
  return [
    `M 498 ${(58 + w2 * 4).toFixed(1)}`,
    `C 424 ${(94 - w1 * 7).toFixed(1)} 364 ${(168 + w2 * 6).toFixed(1)} 284 ${(224 - w1 * 6).toFixed(1)}`,
    `C 202 ${(282 + w2 * 7).toFixed(1)} 114 ${(298 - w1 * 6).toFixed(1)} 38 ${(356 + w2 * 5).toFixed(1)}`,
    `C 118 ${(332 - w1 * 5).toFixed(1)} 218 ${(324 + w2 * 7).toFixed(1)} 318 ${(264 - w1 * 7).toFixed(1)}`,
    `C 406 ${(212 + w2 * 6).toFixed(1)} 470 ${(144 - w1 * 5).toFixed(1)} 498 ${(58 + w2 * 4).toFixed(1)}`,
    "Z",
  ].join(" ");
}

// Broad lower foreground organza veil completely enveloping and dissolving the lower blazer edge
function buildFrontDrapeD(w1: number, w2: number): string {
  return [
    `M 518 ${(318 + w1 * 4).toFixed(1)}`,
    `C 462 ${(374 + w2 * 7).toFixed(1)} 392 ${(412 - w1 * 7).toFixed(1)} 304 ${(424 + w2 * 6).toFixed(1)}`,
    `C 214 ${(436 - w1 * 6).toFixed(1)} 124 ${(428 + w2 * 7).toFixed(1)} 24 ${(456 - w1 * 6).toFixed(1)}`,
    `C -34 ${(472 + w2 * 5).toFixed(1)} -86 ${(488 - w1 * 4).toFixed(1)} -134 ${(506 + w2 * 3).toFixed(1)}`,
    `C -68 ${(508 - w2 * 4).toFixed(1)} 12 ${(512 + w1 * 6).toFixed(1)} 106 ${(506 - w2 * 7).toFixed(1)}`,
    `C 212 ${(500 + w1 * 7).toFixed(1)} 324 ${(518 - w2 * 6).toFixed(1)} 418 ${(466 + w1 * 6).toFixed(1)}`,
    `C 476 ${(434 - w2 * 5).toFixed(1)} 514 ${(382 + w1 * 4).toFixed(1)} 518 ${(318 + w1 * 4).toFixed(1)}`,
    "Z",
  ].join(" ");
}

// Sculpted mid-fold with organic hourglass pinch-and-bloom twist across the blazer waist
function buildFrontTwistD(w1: number, w2: number): string {
  return [
    `M 492 ${(346 - w2 * 4).toFixed(1)}`,
    `C 432 ${(404 + w1 * 6).toFixed(1)} 348 ${(436 - w2 * 6).toFixed(1)} 264 ${(426 + w1 * 6).toFixed(1)}`,
    `C 182 ${(416 - w2 * 6).toFixed(1)} 102 ${(452 + w1 * 6).toFixed(1)} 6 ${(482 - w2 * 5).toFixed(1)}`,
    `C -42 ${(496 + w1 * 4).toFixed(1)} -86 ${(504 - w2 * 3).toFixed(1)} -120 ${(514 + w1 * 2).toFixed(1)}`,
    `C -48 ${(506 - w2 * 4).toFixed(1)} 38 ${(494 + w1 * 6).toFixed(1)} 132 ${(478 - w2 * 6).toFixed(1)}`,
    `C 226 ${(462 + w1 * 7).toFixed(1)} 326 ${(486 - w2 * 6).toFixed(1)} 414 ${(438 + w1 * 5).toFixed(1)}`,
    `C 458 ${(414 - w2 * 4).toFixed(1)} 484 ${(384 + w1 * 3).toFixed(1)} 492 ${(346 - w2 * 4).toFixed(1)}`,
    "Z",
  ].join(" ");
}

// Soft translucent upper petal bloom rising slightly over lower-right sleeve
function buildFrontBloomD(w1: number, w2: number): string {
  return [
    `M 464 ${(366 + w1 * 4).toFixed(1)}`,
    `C 394 ${(424 - w2 * 6).toFixed(1)} 302 ${(452 + w1 * 6).toFixed(1)} 206 ${(446 - w2 * 5).toFixed(1)}`,
    `C 122 ${(440 + w1 * 5).toFixed(1)} 44 ${(468 - w2 * 4).toFixed(1)} -44 ${(498 + w1 * 3).toFixed(1)}`,
    `C 34 ${(486 - w1 * 4).toFixed(1)} 124 ${(474 + w2 * 5).toFixed(1)} 218 ${(474 - w1 * 5).toFixed(1)}`,
    `C 316 ${(474 + w2 * 6).toFixed(1)} 406 ${(446 - w1 * 5).toFixed(1)} 464 ${(366 + w1 * 4).toFixed(1)}`,
    "Z",
  ].join(" ");
}

function buildFrontCrestD(w1: number, w2: number): string {
  return [
    `M 484 ${(354 + w1 * 4).toFixed(1)}`,
    `C 418 ${(410 - w2 * 6).toFixed(1)} 338 ${(436 + w1 * 6).toFixed(1)} 252 ${(432 - w2 * 5).toFixed(1)}`,
    `C 164 ${(428 + w1 * 5).toFixed(1)} 78 ${(456 - w2 * 5).toFixed(1)} -28 ${(488 + w1 * 4).toFixed(1)}`,
    `C -68 ${(500 - w2 * 3).toFixed(1)} -98 ${(506 + w1 * 2).toFixed(1)} -124 ${(512 - w2 * 2).toFixed(1)}`,
  ].join(" ");
}

function buildFrontThreadD(w1: number, w2: number): string {
  return [
    `M 442 ${(396 - w1 * 3).toFixed(1)}`,
    `C 368 ${(444 + w2 * 5).toFixed(1)} 284 ${(468 - w1 * 5).toFixed(1)} 192 ${(462 + w2 * 4).toFixed(1)}`,
    `C 106 ${(456 - w1 * 4).toFixed(1)} 26 ${(480 + w2 * 4).toFixed(1)} -74 ${(508 - w1 * 3).toFixed(1)}`,
  ].join(" ");
}

export function CelestialSilkLayer({
  variant,
  pointerRef,
  className = "",
}: CelestialSilkLayerProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathARef = useRef<SVGPathElement>(null);
  const pathBRef = useRef<SVGPathElement>(null);
  const pathCRef = useRef<SVGPathElement>(null);
  const crestRef = useRef<SVGPathElement>(null);
  const threadRef = useRef<SVGPathElement>(null);
  const sheenDotRef = useRef<SVGCircleElement>(null);

  const gradA = useId();
  const gradB = useId();
  const gradC = useId();
  const rimGrad = useId();
  const fadeMask = useId();
  const fadeMaskGrad = useId();
  const softVeilBlur = useId();
  const glowFilter = useId();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.04 }
    );
    io.observe(svg);

    let rafId = 0;
    let lastNow = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      if (!document.hidden && inView) {
        elapsed += dt;
        const px = pointerRef?.current?.x ?? 0;
        const py = pointerRef?.current?.y ?? 0;

        // Asynchronous smooth harmonic waves (15s & 21s) + subtle pointer-driven curvature response
        const w1 = Math.sin((elapsed / 15) * Math.PI * 2) + py * 0.6;
        const w2 = Math.cos((elapsed / 21) * Math.PI * 2 + 0.85) + px * 0.5;

        if (variant === "rear") {
          if (pathARef.current) pathARef.current.setAttribute("d", buildRearBillowD(w1, w2));
          if (pathBRef.current) pathBRef.current.setAttribute("d", buildRearVeilD(w1, w2));
        } else {
          if (pathARef.current) pathARef.current.setAttribute("d", buildFrontDrapeD(w1, w2));
          if (pathBRef.current) pathBRef.current.setAttribute("d", buildFrontTwistD(w1, w2));
          if (pathCRef.current) pathCRef.current.setAttribute("d", buildFrontBloomD(w1, w2));
          if (crestRef.current) crestRef.current.setAttribute("d", buildFrontCrestD(w1, w2));
          if (threadRef.current) threadRef.current.setAttribute("d", buildFrontThreadD(w1, w2));

          // Moving luminous specular reflection along primary organza crest
          if (crestRef.current && sheenDotRef.current) {
            const len = crestRef.current.getTotalLength();
            if (len > 40) {
              const t = (elapsed % 17) / 17;
              const pt = crestRef.current.getPointAtLength(t * len);
              const fade = t < 0.14 ? t / 0.14 : t > 0.86 ? (1 - t) / 0.14 : 1;
              sheenDotRef.current.setAttribute("cx", pt.x.toFixed(1));
              sheenDotRef.current.setAttribute("cy", pt.y.toFixed(1));
              sheenDotRef.current.style.opacity = (0.88 * fade).toFixed(2);
            }
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [variant, pointerRef]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 540 530"
      fill="none"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible select-none ${className}`.trim()}
    >
      <defs>
        <linearGradient id={fadeMaskGrad} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="18%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="84%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        <mask id={fadeMask}>
          <rect x="-150" y="0" width="740" height="560" fill={`url(#${fadeMaskGrad})`} />
        </mask>

        <filter id={softVeilBlur} x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>

        {variant === "rear" ? (
          <>
            <linearGradient id={gradA} x1="95%" y1="10%" x2="10%" y2="90%">
              <stop offset="0%" stopColor="var(--silk-lavender-a)" stopOpacity="0.16" />
              <stop offset="32%" stopColor="var(--silk-lavender-a)" stopOpacity="0.78" />
              <stop offset="68%" stopColor="var(--silk-rose-a)" stopOpacity="0.62" />
              <stop offset="100%" stopColor="var(--silk-lavender-b)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={gradB} x1="90%" y1="4%" x2="14%" y2="96%">
              <stop offset="0%" stopColor="var(--silk-highlight)" stopOpacity="0.12" />
              <stop offset="46%" stopColor="var(--silk-rose-b)" stopOpacity="0.48" />
              <stop offset="100%" stopColor="var(--silk-lavender-b)" stopOpacity="0" />
            </linearGradient>
          </>
        ) : (
          <>
            <linearGradient id={gradA} x1="92%" y1="14%" x2="6%" y2="92%">
              <stop offset="0%" stopColor="var(--silk-lavender-a)" stopOpacity="0.2" />
              <stop offset="28%" stopColor="var(--silk-rose-a)" stopOpacity="0.92" />
              <stop offset="60%" stopColor="var(--silk-lavender-a)" stopOpacity="0.82" />
              <stop offset="86%" stopColor="var(--silk-rose-b)" stopOpacity="0.42" />
              <stop offset="100%" stopColor="var(--silk-rose-b)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={gradB} x1="88%" y1="8%" x2="12%" y2="94%">
              <stop offset="0%" stopColor="var(--silk-highlight)" stopOpacity="0.54" />
              <stop offset="36%" stopColor="var(--silk-rose-a)" stopOpacity="0.76" />
              <stop offset="74%" stopColor="var(--silk-shadow)" stopOpacity="0.42" />
              <stop offset="100%" stopColor="var(--silk-lavender-b)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={gradC} x1="84%" y1="20%" x2="10%" y2="90%">
              <stop offset="0%" stopColor="var(--silk-highlight)" stopOpacity="0.46" />
              <stop offset="48%" stopColor="var(--silk-lavender-a)" stopOpacity="0.52" />
              <stop offset="100%" stopColor="var(--silk-rose-a)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={rimGrad} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
              <stop offset="24%" stopColor="var(--decorative-gold)" stopOpacity="0.78" />
              <stop offset="62%" stopColor="var(--silk-highlight)" stopOpacity="0.88" />
              <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0" />
            </linearGradient>
            <filter id={glowFilter} x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </>
        )}
      </defs>

      <g mask={`url(#${fadeMask})`}>
        {variant === "rear" ? (
          <>
            <path
              ref={pathBRef}
              d={buildRearVeilD(0, 0)}
              fill={`url(#${gradB})`}
              filter={`url(#${softVeilBlur})`}
            />
            <path ref={pathARef} d={buildRearBillowD(0, 0)} fill={`url(#${gradA})`} />
          </>
        ) : (
          <>
            {/* Layer 1: Soft diffused organza under-drape erasing horizontal blazer edge */}
            <path
              ref={pathARef}
              d={buildFrontDrapeD(0, 0)}
              fill={`url(#${gradA})`}
              filter={`url(#${softVeilBlur})`}
            />
            {/* Layer 2: Crisp sculpted pinch-and-bloom foreground organza twist */}
            <path ref={pathBRef} d={buildFrontTwistD(0, 0)} fill={`url(#${gradB})`} />
            {/* Layer 3: Translucent overlapping pearl-lavender fold */}
            <path ref={pathCRef} d={buildFrontBloomD(0, 0)} fill={`url(#${gradC})`} />
            {/* Selective champagne rim highlight along primary fold crest */}
            <path
              ref={crestRef}
              d={buildFrontCrestD(0, 0)}
              stroke={`url(#${rimGrad})`}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Fine luminous silk weave filament */}
            <path
              ref={threadRef}
              d={buildFrontThreadD(0, 0)}
              stroke="var(--silk-highlight)"
              strokeWidth="0.7"
              strokeOpacity="0.52"
              strokeLinecap="round"
            />
            {/* Traveling champagne reflection gliding smoothly along the fold */}
            <circle
              ref={sheenDotRef}
              cx="252"
              cy="432"
              r="2.3"
              fill="var(--decorative-gold)"
              filter={`url(#${glowFilter})`}
              style={{ opacity: 0.72 }}
            />
            {/* Sparse stardust flecks caught inside the diagonal silk trail */}
            <circle
              cx="148"
              cy="458"
              r="1.4"
              fill="var(--decorative-gold)"
              className="motion-twinkle-a"
            />
            <circle
              cx="326"
              cy="434"
              r="1.3"
              fill="var(--silk-highlight)"
              className="motion-twinkle-b"
            />
            <circle
              cx="46"
              cy="482"
              r="1.5"
              fill="var(--decorative-rose)"
              className="motion-twinkle-c"
            />
          </>
        )}
      </g>
    </svg>
  );
}
