"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import type { ImageAsset } from "@/features/projects/model";

interface HeroCelestialStageProps {
  readonly portrait: ImageAsset;
}

// Primary tilted elliptical orbit geometry centered at (260, 294) rotated -22deg
const BACK_ORBIT_D = "M 26 294 A 234 94 0 0 1 494 294";
const FRONT_ORBIT_D = "M 494 294 A 234 94 0 0 1 26 294";

export function HeroCelestialStage({ portrait }: HeroCelestialStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const backOrbitSvgRef = useRef<SVGSVGElement>(null);
  const frontOrbitSvgRef = useRef<SVGSVGElement>(null);
  const backPathRef = useRef<SVGPathElement>(null);
  const frontPathRef = useRef<SVGPathElement>(null);
  const backStarRef = useRef<SVGGElement>(null);
  const frontStarRef = useRef<SVGGElement>(null);
  const frontTrailRef = useRef<SVGLineElement>(null);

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
    const start = performance.now();
    const orbitDurationSec = 48;

    const tick = (now: number) => {
      const paused =
        prefersReduced ||
        document.hidden ||
        !inView ||
        document.documentElement.dataset.motion === "paused";

      if (!paused) {
        curX += (targetX - curX) * 0.06;
        curY += (targetY - curY) * 0.06;

        if (haloRef.current) {
          haloRef.current.style.transform = `translate3d(${(curX * 5).toFixed(2)}px, ${(curY * 4).toFixed(2)}px, 0)`;
        }
        if (backOrbitSvgRef.current) {
          backOrbitSvgRef.current.style.transform = `translate3d(${(curX * -4).toFixed(2)}px, ${(curY * -2.5).toFixed(2)}px, 0)`;
        }
        if (frontOrbitSvgRef.current) {
          frontOrbitSvgRef.current.style.transform = `translate3d(${(curX * 2.5).toFixed(2)}px, ${(curY * 1.5).toFixed(2)}px, 0)`;
        }

        // Single orbiting star traveling seamlessly across Back Orbit -> Front Orbit with true occlusion
        const backPath = backPathRef.current;
        const frontPath = frontPathRef.current;
        const backStar = backStarRef.current;
        const frontStar = frontStarRef.current;
        const frontTrail = frontTrailRef.current;

        if (backPath && frontPath && backStar && frontStar) {
          const cycle = (((now - start) / 1000) % orbitDurationSec) / orbitDurationSec;
          if (cycle < 0.5) {
            const t = cycle * 2;
            const len = backPath.getTotalLength();
            const pt = backPath.getPointAtLength(t * len);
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
        frontPathRef.current.getTotalLength() * 0.26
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
      className="relative mx-auto aspect-[520/510] w-full max-w-[400px] select-none sm:max-w-[480px] lg:max-w-[545px]"
    >
      {/* Layer 1: Outer Celestial Atmosphere (soft plum, lavender & rose diffusion) */}
      <div
        aria-hidden="true"
        className="motion-glow-breathe pointer-events-none absolute -inset-12 z-[2] rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle at 52% 46%, var(--atmo-rose) 0%, var(--atmo-lavender) 46%, transparent 72%)",
        }}
      />

      {/* Layer 2: Inner Abstract Celestial Halo (asymmetric soft luminous ring with slightly darker center) */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[4%] z-[5] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 46% 42%, transparent 28%, var(--portrait-ambient) 56%, var(--atmo-lavender) 70%, transparent 82%)",
          opacity: 0.88,
        }}
      />

      {/* Layer 3: Back Primary Stellar Orbit + Secondary Partial Dotted Arc + Personalized S-Constellation */}
      <svg
        ref={backOrbitSvgRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 520 510"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[10] h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={primaryGrad} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.16" />
            <stop offset="30%" stopColor="var(--decorative-gold)" stopOpacity="0.68" />
            <stop offset="72%" stopColor="var(--decorative-lavender)" stopOpacity="0.52" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Secondary partial dotted orbit (~35% arc) */}
        <g transform="rotate(24 260 282)" className="hidden sm:block">
          <path
            d="M 48 230 A 234 106 0 0 1 398 194"
            stroke="var(--decorative-lavender)"
            strokeWidth="0.85"
            strokeOpacity="0.34"
            strokeDasharray="3 7"
          />
          <line
            x1="260"
            y1="170"
            x2="260"
            y2="178"
            stroke="var(--decorative-gold)"
            strokeWidth="0.8"
            strokeOpacity="0.45"
          />
          <line
            x1="312"
            y1="175"
            x2="310"
            y2="182"
            stroke="var(--decorative-gold)"
            strokeWidth="0.7"
            strokeOpacity="0.35"
          />
        </g>

        {/* Primary Personalized S-Inspired Constellation (upper-right, 6 curated nodes) */}
        <g opacity="0.82">
          <path
            d="M 448 88 L 412 104 L 424 134 L 460 154 L 434 186 L 398 196"
            stroke="var(--decorative-line)"
            strokeWidth="0.85"
          />
          <circle
            cx="448"
            cy="88"
            r="2.2"
            fill="var(--decorative-gold)"
            className="motion-twinkle-a"
          />
          <circle cx="412" cy="104" r="1.7" fill="var(--decorative-lavender)" />
          <circle
            cx="424"
            cy="134"
            r="2"
            fill="var(--decorative-rose)"
            className="motion-twinkle-b"
          />
          <circle
            cx="460"
            cy="154"
            r="2.4"
            fill="var(--decorative-gold)"
            className="motion-twinkle-c"
          />
          <circle cx="434" cy="186" r="1.6" fill="var(--decorative-lavender)" />
          <circle cx="398" cy="196" r="1.8" fill="var(--decorative-gold)" />
        </g>

        {/* Secondary Quiet Constellation (lower-left, 4 nodes echoed by orbit) */}
        <g opacity="0.65">
          <path
            d="M 52 334 L 84 356 L 68 394 L 106 412"
            stroke="var(--decorative-line-soft)"
            strokeWidth="0.8"
            strokeDasharray="2 4"
          />
          <circle cx="52" cy="334" r="1.6" fill="var(--decorative-lavender)" />
          <circle
            cx="84"
            cy="356"
            r="2"
            fill="var(--decorative-gold)"
            className="motion-twinkle-b"
          />
          <circle cx="68" cy="394" r="1.5" fill="var(--decorative-rose)" />
          <circle cx="106" cy="412" r="1.8" fill="var(--decorative-gold)" />
        </g>

        {/* Primary tilted elliptical back orbit */}
        <g transform="rotate(-22 260 294)">
          <path
            ref={backPathRef}
            d={BACK_ORBIT_D}
            stroke={`url(#${primaryGrad})`}
            strokeWidth="0.95"
          />
          <g ref={backStarRef} style={{ opacity: 0 }}>
            <circle cx="0" cy="0" r="2.8" fill="var(--decorative-gold)" />
            <circle cx="0" cy="0" r="6.5" stroke="var(--decorative-gold)" strokeOpacity="0.32" />
          </g>
        </g>
      </svg>

      {/* Layer 4: Original Preserved Portrait (100% static, reliable CSS gradient fade mask) */}
      <div
        className="relative z-[20] mx-auto flex h-full w-[86%] items-end justify-center sm:w-[84%]"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.68) 93%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.68) 93%, transparent 100%)",
        }}
      >
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          priority
          sizes="(max-width: 640px) 360px, (max-width: 1024px) 420px, 480px"
          className="h-[94%] w-full object-contain object-bottom [filter:drop-shadow(-4px_0_12px_rgba(188,168,214,0.18))_drop-shadow(4px_0_12px_rgba(234,178,195,0.18))]"
          style={{
            objectPosition: portrait.objectPosition ?? "50% 8%",
          }}
        />
      </div>

      {/* Layer 5: Foreground Primary Stellar Orbit Arc + Orbiting Star + 3 Signature Stars */}
      <svg
        ref={frontOrbitSvgRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 520 510"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[26] h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={frontGrad} x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.2" />
            <stop offset="28%" stopColor="var(--decorative-gold)" stopOpacity="0.82" />
            <stop offset="68%" stopColor="var(--decorative-rose)" stopOpacity="0.62" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.16" />
          </linearGradient>
          <filter id={starGlow} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Primary tilted elliptical front arc passing gracefully across lower blazer */}
        <g transform="rotate(-22 260 294)">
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
            strokeWidth="1.6"
            strokeLinecap="round"
            style={{ opacity: 0 }}
          />
          <g ref={frontStarRef} style={{ opacity: 0 }}>
            <path
              d="M 0 -7 C 0.6 -1.8 1.8 -0.6 7 0 C 1.8 0.6 0.6 1.8 0 7 C -0.6 1.8 -1.8 0.6 -7 0 C -1.8 -0.6 -0.6 -1.8 0 -7 Z"
              fill="var(--decorative-gold)"
              filter={`url(#${starGlow})`}
            />
            <circle
              cx="0"
              cy="0"
              r="8"
              stroke="var(--decorative-gold)"
              strokeOpacity="0.3"
              strokeWidth="0.8"
            />
          </g>
        </g>

        {/* Primary Signature 8-Point Star (upper-right open space) */}
        <g className="motion-twinkle-a">
          <path
            d="M 448 76 C 448.8 84 452 87.2 460 88 C 452 88.8 448.8 92 448 100 C 447.2 92 444 88.8 436 88 C 444 87.2 447.2 84 448 76 Z"
            fill="var(--decorative-gold)"
            filter={`url(#${starGlow})`}
          />
        </g>

        {/* Secondary Four-Point Star (lower-left) */}
        <path
          d="M 78 408 C 78.5 413 80.5 415 85.5 415.5 C 80.5 416 78.5 418 78 423 C 77.5 418 75.5 416 70.5 415.5 C 75.5 415 77.5 413 78 408 Z"
          fill="var(--decorative-gold)"
          className="motion-twinkle-b"
        />

        {/* Delicate Sparkle (upper-left) */}
        <path
          d="M 102 126 C 102.3 129 103.8 130.5 106.8 130.8 C 103.8 131.1 102.3 132.6 102 135.6 C 101.7 132.6 100.2 131.1 97.2 130.8 C 100.2 130.5 101.7 129 102 126 Z"
          fill="var(--decorative-rose)"
          className="motion-twinkle-c"
        />
      </svg>
    </div>
  );
}
