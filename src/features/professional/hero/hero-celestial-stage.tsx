"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import type { ImageAsset } from "@/features/projects/model";
import { CelestialSilkLayer } from "./celestial-silk-layers";

interface HeroCelestialStageProps {
  readonly portrait: ImageAsset;
}

// Primary tilted elliptical orbit geometry centered at (270, 304) rotated -22deg
const BACK_ORBIT_D = "M 34 304 A 236 92 0 0 1 506 304";
const FRONT_ORBIT_D = "M 506 304 A 236 92 0 0 1 34 304";

// Main upper-right asymmetric branching constellation (10 nodes)
const UPPER_CONSTELLATION_NODES = [
  { x: 454, y: 74, r: 2.6, star: true, twinkle: "a" },
  { x: 416, y: 98, r: 1.9, star: false, twinkle: null },
  { x: 438, y: 128, r: 2.2, star: false, twinkle: "b" },
  { x: 478, y: 118, r: 1.6, star: false, twinkle: null },
  { x: 474, y: 158, r: 2.4, star: false, twinkle: "c" },
  { x: 432, y: 178, r: 1.8, star: false, twinkle: null },
  { x: 394, y: 162, r: 1.7, star: false, twinkle: null },
  { x: 404, y: 204, r: 2.1, star: false, twinkle: "a" },
  { x: 458, y: 214, r: 1.6, star: false, twinkle: null },
  { x: 504, y: 184, r: 1.5, star: false, twinkle: "b" },
] as const;

export function HeroCelestialStage({ portrait }: HeroCelestialStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const backOrbitSvgRef = useRef<SVGSVGElement>(null);
  const frontOrbitSvgRef = useRef<SVGSVGElement>(null);
  const backPathRef = useRef<SVGPathElement>(null);
  const frontPathRef = useRef<SVGPathElement>(null);
  const backStarRef = useRef<SVGGElement>(null);
  const frontStarRef = useRef<SVGGElement>(null);
  const frontTrailRef = useRef<SVGLineElement>(null);
  const pointerStateRef = useRef({ x: 0, y: 0 });

  const discGrad = useId();
  const crescentGrad = useId();
  const primaryGrad = useId();
  const frontGrad = useId();
  const starGlow = useId();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(stage);

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onMove = (e: PointerEvent) => {
      if (!canHover || prefersReduced) return;
      const r = stage.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      targetX = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      targetY = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    if (canHover && !prefersReduced) {
      stage.addEventListener("pointermove", onMove, { passive: true });
      stage.addEventListener("pointerleave", onLeave);
    }

    let rafId = 0;
    let lastNow = performance.now();
    let elapsed = 0;
    const orbitDurationSec = 44;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const paused = prefersReduced || document.hidden || !inView;

      if (!paused) {
        elapsed += dt;
        curX += (targetX - curX) * 0.06;
        curY += (targetY - curY) * 0.06;
        pointerStateRef.current.x = curX;
        pointerStateRef.current.y = curY;

        // Multi-depth pointer parallax: background 3px, portrait 5px, foreground accents 9px
        if (discRef.current) {
          discRef.current.style.transform = `translate3d(${(curX * 3).toFixed(2)}px, ${(curY * 2.5).toFixed(2)}px, 0)`;
        }
        if (backOrbitSvgRef.current) {
          backOrbitSvgRef.current.style.transform = `translate3d(${(curX * -4).toFixed(2)}px, ${(curY * -3).toFixed(2)}px, 0)`;
        }
        if (portraitRef.current) {
          portraitRef.current.style.transform = `translate3d(${(curX * 5).toFixed(2)}px, ${(curY * 3.5).toFixed(2)}px, 0)`;
        }
        if (frontOrbitSvgRef.current) {
          frontOrbitSvgRef.current.style.transform = `translate3d(${(curX * 9).toFixed(2)}px, ${(curY * 6.5).toFixed(2)}px, 0)`;
        }

        // Single traveling star seamlessly orbiting Back -> Front with true portrait occlusion
        const backPath = backPathRef.current;
        const frontPath = frontPathRef.current;
        const backStar = backStarRef.current;
        const frontStar = frontStarRef.current;
        const frontTrail = frontTrailRef.current;

        if (backPath && frontPath && backStar && frontStar) {
          const cycle = (0.58 + elapsed / orbitDurationSec) % 1;
          if (cycle < 0.5) {
            const t = cycle * 2;
            const pt = backPath.getPointAtLength(t * backPath.getTotalLength());
            backStar.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
            backStar.style.opacity = "0.78";
            frontStar.style.opacity = "0";
            if (frontTrail) frontTrail.style.opacity = "0";
          } else {
            const t = (cycle - 0.5) * 2;
            const len = frontPath.getTotalLength();
            const dist = t * len;
            const pt = frontPath.getPointAtLength(dist);
            const prev = frontPath.getPointAtLength(Math.max(0, dist - 22));
            frontStar.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
            frontStar.style.opacity = "1";
            backStar.style.opacity = "0";
            if (frontTrail) {
              frontTrail.setAttribute("x1", prev.x.toFixed(1));
              frontTrail.setAttribute("y1", prev.y.toFixed(1));
              frontTrail.setAttribute("x2", pt.x.toFixed(1));
              frontTrail.setAttribute("y2", pt.y.toFixed(1));
              frontTrail.style.opacity = "0.52";
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    } else if (frontPathRef.current && frontStarRef.current) {
      const pt = frontPathRef.current.getPointAtLength(
        frontPathRef.current.getTotalLength() * 0.24
      );
      frontStarRef.current.setAttribute(
        "transform",
        `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`
      );
      frontStarRef.current.style.opacity = "1";
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative mx-auto aspect-[540/530] w-full max-w-[330px] select-none sm:max-w-[440px] lg:max-w-[535px]"
    >
      {/* Layer 1: Atmospheric Lavender/Rose Diffusion */}
      <div
        aria-hidden="true"
        className="motion-glow-breathe pointer-events-none absolute -inset-12 z-[2] rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, var(--atmo-rose) 0%, var(--atmo-lavender) 46%, transparent 74%)",
        }}
      />

      {/* Layer 2: Redesigned Atmospheric Celestial Disc with Partial Crescent Highlight & Feathered Edge */}
      <div ref={discRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
        <svg viewBox="0 0 540 530" fill="none" className="h-full w-full overflow-visible">
          <defs>
            <radialGradient id={discGrad} cx="42%" cy="38%" r="54%">
              <stop offset="0%" stopColor="var(--portrait-backdrop-start)" stopOpacity="0.92" />
              <stop offset="58%" stopColor="var(--portrait-backdrop-end)" stopOpacity="0.72" />
              <stop offset="86%" stopColor="var(--atmo-lavender)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={crescentGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.65" />
              <stop offset="52%" stopColor="var(--silk-highlight)" stopOpacity="0.48" />
              <stop offset="100%" stopColor="var(--decorative-rose)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft feathered celestial disc placed slightly lower so head emerges above upper arc */}
          <circle cx="272" cy="296" r="192" fill={`url(#${discGrad})`} />

          {/* Partial crescent highlight rim along upper-left disc edge */}
          <path
            d="M 106 238 A 178 178 0 0 1 312 122"
            stroke={`url(#${crescentGrad})`}
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          {/* Quiet distant star specks */}
          <circle cx="102" cy="146" r="1.3" fill="var(--decorative-gold)" opacity="0.7" />
          <circle cx="144" cy="96" r="1.1" fill="var(--decorative-lavender)" opacity="0.6" />
          <circle cx="482" cy="276" r="1.4" fill="var(--decorative-rose)" opacity="0.65" />
        </svg>
      </div>

      {/* Layer 3A: Rear Translucent Celestial Silk flowing behind portrait */}
      <CelestialSilkLayer variant="rear" pointerRef={pointerStateRef} className="z-[9]" />

      {/* Layer 3B: Rear Orbit + 10-Node Upper-Right Constellation + Left Shoulder Cluster + Faceted Crystal */}
      <svg
        ref={backOrbitSvgRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 540 530"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[12] h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={primaryGrad} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.14" />
            <stop offset="32%" stopColor="var(--decorative-gold)" stopOpacity="0.68" />
            <stop offset="72%" stopColor="var(--decorative-lavender)" stopOpacity="0.52" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        {/* Main Asymmetric 10-Node Constellation Cluster (upper-right) */}
        <g opacity="0.88">
          <g stroke="var(--decorative-line)" strokeWidth="0.85">
            <line x1="454" y1="74" x2="416" y2="98" />
            <line x1="416" y1="98" x2="438" y2="128" />
            <line x1="454" y1="74" x2="478" y2="118" />
            <line x1="438" y1="128" x2="478" y2="118" />
            <line x1="438" y1="128" x2="474" y2="158" />
            <line x1="474" y1="158" x2="432" y2="178" />
            <line x1="438" y1="128" x2="394" y2="162" />
            <line x1="432" y1="178" x2="404" y2="204" />
            <line x1="432" y1="178" x2="458" y2="214" strokeDasharray="2.5 4" />
            <line x1="474" y1="158" x2="504" y2="184" strokeDasharray="2 4" />
          </g>

          {UPPER_CONSTELLATION_NODES.map((n, idx) =>
            n.star ? (
              <path
                key={idx}
                d={`M ${n.x} ${n.y - 8} C ${n.x + 0.7} ${n.y - 2} ${n.x + 2} ${n.y - 0.7} ${n.x + 8} ${n.y} C ${n.x + 2} ${n.y + 0.7} ${n.x + 0.7} ${n.y + 2} ${n.x} ${n.y + 8} C ${n.x - 0.7} ${n.y + 2} ${n.x - 2} ${n.y + 0.7} ${n.x - 8} ${n.y} C ${n.x - 2} ${n.y - 0.7} ${n.x - 0.7} ${n.y - 2} ${n.x} ${n.y - 8} Z`}
                fill="var(--decorative-gold)"
                className={n.twinkle ? `motion-twinkle-${n.twinkle}` : undefined}
              />
            ) : (
              <circle
                key={idx}
                cx={n.x}
                cy={n.y}
                r={n.r}
                fill={idx % 2 === 0 ? "var(--decorative-gold)" : "var(--decorative-rose)"}
                className={n.twinkle ? `motion-twinkle-${n.twinkle}` : undefined}
              />
            )
          )}
        </g>

        {/* Subtle Translucent Faceted Crystal Fragment near upper-right constellation */}
        <g transform="translate(492 104) rotate(16)" className="hidden sm:block">
          <polygon
            points="0,-13 8,0 0,13 -8,0"
            fill="var(--crystal-facet-1)"
            stroke="var(--crystal-edge)"
            strokeWidth="0.75"
          />
          <polygon points="0,-13 8,0 0,0" fill="var(--crystal-facet-4)" opacity="0.65" />
          <polygon points="0,13 -8,0 0,0" fill="var(--crystal-facet-3)" opacity="0.55" />
        </g>

        {/* Secondary Small Cluster (left shoulder area) */}
        <g opacity="0.72" className="hidden sm:block">
          <path
            d="M 52 318 L 88 338 L 70 374 L 106 392"
            stroke="var(--decorative-line-soft)"
            strokeWidth="0.8"
            strokeDasharray="2.5 4.5"
          />
          <circle cx="52" cy="318" r="1.6" fill="var(--decorative-lavender)" />
          <rect
            x="86"
            y="336"
            width="4"
            height="4"
            transform="rotate(45 88 338)"
            fill="var(--decorative-gold)"
          />
          <circle cx="70" cy="374" r="1.6" fill="var(--decorative-rose)" />
          <circle
            cx="106"
            cy="392"
            r="1.9"
            fill="var(--decorative-gold)"
            className="motion-twinkle-b"
          />
        </g>

        {/* Rear Tilted Elliptical Orbit */}
        <g transform="rotate(-22 270 304)">
          <path
            ref={backPathRef}
            d={BACK_ORBIT_D}
            stroke={`url(#${primaryGrad})`}
            strokeWidth="0.95"
          />
          <g ref={backStarRef} style={{ opacity: 0 }}>
            <circle cx="0" cy="0" r="2.6" fill="var(--decorative-gold)" />
          </g>
        </g>
      </svg>

      {/* Layer 4: Original Preserved Portrait (head emerging above disc rim, smooth fade into silk) */}
      <div
        ref={portraitRef}
        className="relative z-[20] mx-auto flex h-full w-[86%] items-end justify-center pb-8 sm:w-[84%] sm:pb-9"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.62) 80%, rgba(0,0,0,0.14) 90%, transparent 98%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.62) 80%, rgba(0,0,0,0.14) 90%, transparent 98%)",
        }}
      >
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          priority
          sizes="(max-width: 640px) 320px, (max-width: 1024px) 420px, 490px"
          className="h-[95%] w-full object-contain object-bottom [filter:drop-shadow(-5px_0_14px_rgba(188,168,214,0.22))_drop-shadow(5px_0_14px_rgba(234,178,195,0.2))]"
          style={{
            objectPosition: portrait.objectPosition ?? "50% 6%",
          }}
        />
      </div>

      {/* Layer 5A: Foreground Flowing Celestial Silk draping across lower blazer & tapering diagonally left */}
      <CelestialSilkLayer variant="front" pointerRef={pointerStateRef} className="z-[24]" />

      {/* Layer 5B & 6: Foreground Partial Orbit + Traveling Star + Accent Stars */}
      <svg
        ref={frontOrbitSvgRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 540 530"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[28] h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={frontGrad} x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.18" />
            <stop offset="28%" stopColor="var(--decorative-gold)" stopOpacity="0.82" />
            <stop offset="68%" stopColor="var(--decorative-rose)" stopOpacity="0.58" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.14" />
          </linearGradient>
          <filter id={starGlow} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform="rotate(-22 270 304)">
          <path
            ref={frontPathRef}
            d={FRONT_ORBIT_D}
            stroke={`url(#${frontGrad})`}
            strokeWidth="1.05"
          />
          <line
            ref={frontTrailRef}
            x1="0"
            y1="0"
            x2="0"
            y2="0"
            stroke="var(--decorative-gold)"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ opacity: 0 }}
          />
          <g ref={frontStarRef} style={{ opacity: 0 }}>
            <path
              d="M 0 -6.8 C 0.6 -1.8 1.8 -0.6 6.8 0 C 1.8 0.6 0.6 1.8 0 6.8 C -0.6 1.8 -1.8 0.6 -6.8 0 C -1.8 -0.6 -0.6 -1.8 0 -6.8 Z"
              fill="var(--decorative-gold)"
              filter={`url(#${starGlow})`}
            />
          </g>
        </g>

        {/* Foreground Sparkle Accents */}
        <path
          d="M 98 118 C 98.4 122 100.2 123.8 104.2 124.2 C 100.2 124.6 98.4 126.4 98 130.4 C 97.6 126.4 95.8 124.6 91.8 124.2 C 95.8 123.8 97.6 122 98 118 Z"
          fill="var(--decorative-gold)"
          filter={`url(#${glowIdSafe(starGlow)})`}
          className="motion-twinkle-c"
        />
        <circle
          cx="432"
          cy="394"
          r="1.8"
          fill="var(--decorative-gold)"
          className="motion-twinkle-a"
        />
      </svg>
    </div>
  );
}

function glowIdSafe(id: string): string {
  return id;
}
