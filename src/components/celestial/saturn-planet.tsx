"use client";

import { useEffect, useId, useRef } from "react";

interface SaturnPlanetProps {
  readonly className?: string;
}

// Tilted ring geometry centered at (110, 70) rotated -18deg
const BACK_RING_D = "M 22 70 A 88 24 0 0 1 198 70";
const FRONT_RING_D = "M 198 70 A 88 24 0 0 1 22 70";

export function SaturnPlanet({ className = "" }: SaturnPlanetProps) {
  const containerRef = useRef<SVGSVGElement>(null);
  const backRingRef = useRef<SVGPathElement>(null);
  const frontRingRef = useRef<SVGPathElement>(null);
  const backSatRef = useRef<SVGCircleElement>(null);
  const frontSatRef = useRef<SVGCircleElement>(null);
  const shimmerRef = useRef<SVGCircleElement>(null);

  const sphereGrad = useId();
  const ringGrad = useId();
  const pearlGrad = useId();
  const sphereClip = useId();
  const glowId = useId();

  useEffect(() => {
    const svg = containerRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(svg);

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const paused =
        document.hidden || !inView || document.documentElement.dataset.motion === "paused";
      if (!paused && backRingRef.current && frontRingRef.current) {
        const elapsed = (now - start) / 1000;

        // Satellite pearl orbiting smoothly with true back/front occlusion (44s full orbit)
        const satCycle = (elapsed % 44) / 44;
        if (satCycle < 0.5) {
          const pt = backRingRef.current.getPointAtLength(
            satCycle * 2 * backRingRef.current.getTotalLength()
          );
          if (backSatRef.current) {
            backSatRef.current.setAttribute("cx", pt.x.toFixed(1));
            backSatRef.current.setAttribute("cy", pt.y.toFixed(1));
            backSatRef.current.style.opacity = "0.85";
          }
          if (frontSatRef.current) frontSatRef.current.style.opacity = "0";
        } else {
          const pt = frontRingRef.current.getPointAtLength(
            (satCycle - 0.5) * 2 * frontRingRef.current.getTotalLength()
          );
          if (frontSatRef.current) {
            frontSatRef.current.setAttribute("cx", pt.x.toFixed(1));
            frontSatRef.current.setAttribute("cy", pt.y.toFixed(1));
            frontSatRef.current.style.opacity = "1";
          }
          if (backSatRef.current) backSatRef.current.style.opacity = "0";
        }

        // Slow champagne reflection glint along front ring (24s cycle)
        if (shimmerRef.current) {
          const t = (elapsed % 24) / 24;
          const pt = frontRingRef.current.getPointAtLength(
            t * frontRingRef.current.getTotalLength()
          );
          const fade = t < 0.15 ? t / 0.15 : t > 0.85 ? (1 - t) / 0.15 : 1;
          shimmerRef.current.setAttribute("cx", pt.x.toFixed(1));
          shimmerRef.current.setAttribute("cy", pt.y.toFixed(1));
          shimmerRef.current.style.opacity = (0.85 * fade).toFixed(2);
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
    <svg
      ref={containerRef}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 220 140"
      fill="none"
      className={`pointer-events-none select-none ${className}`.trim()}
    >
      <defs>
        <radialGradient id={sphereGrad} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="var(--illus-moon-light)" />
          <stop offset="48%" stopColor="var(--illus-moon-mid)" />
          <stop offset="82%" stopColor="var(--decorative-lavender)" />
          <stop offset="100%" stopColor="var(--illus-moon-shadow)" />
        </radialGradient>

        <linearGradient id={ringGrad} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.14" />
          <stop offset="28%" stopColor="var(--decorative-gold)" stopOpacity="0.72" />
          <stop offset="56%" stopColor="var(--glass-rim)" stopOpacity="0.86" />
          <stop offset="82%" stopColor="var(--decorative-rose)" stopOpacity="0.58" />
          <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.14" />
        </linearGradient>

        <radialGradient id={pearlGrad} cx="32%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="60%" stopColor="var(--illus-moon-mid)" />
          <stop offset="100%" stopColor="var(--decorative-lavender)" />
        </radialGradient>

        <clipPath id={sphereClip}>
          <circle cx="110" cy="70" r="32" />
        </clipPath>

        <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Back Ring & Back-Phase Orbiting Satellite (occluded behind sphere) */}
      <g transform="rotate(-18 110 70)">
        <path
          ref={backRingRef}
          d={BACK_RING_D}
          stroke={`url(#${ringGrad})`}
          strokeWidth="6"
          strokeOpacity="0.58"
        />
        <path
          d="M 16 70 A 94 27 0 0 1 204 70"
          stroke="var(--decorative-gold)"
          strokeWidth="0.8"
          strokeOpacity="0.48"
        />
        <circle
          ref={backSatRef}
          cx="182"
          cy="56"
          r="3.8"
          fill={`url(#${pearlGrad})`}
          stroke="var(--decorative-gold)"
          strokeWidth="0.6"
          style={{ opacity: 0 }}
        />
      </g>

      {/* Pearlescent Planet Sphere with subtle atmospheric bands & ring shadow */}
      <g className="motion-glow-breathe">
        <circle
          cx="110"
          cy="70"
          r="32"
          fill={`url(#${sphereGrad})`}
          stroke="var(--glass-rim)"
          strokeWidth="0.9"
        />
        <g clipPath={`url(#${sphereClip})`} transform="rotate(-18 110 70)">
          <rect x="72" y="51" width="76" height="4.5" fill="#ffffff" opacity="0.2" />
          <rect x="72" y="62" width="76" height="5" fill="var(--decorative-rose)" opacity="0.18" />
          <rect
            x="72"
            y="75"
            width="76"
            height="4"
            fill="var(--illus-moon-shadow)"
            opacity="0.28"
          />
          <path
            d="M 76 72 Q 110 81 144 72"
            stroke="var(--illus-moon-shadow)"
            strokeWidth="3.2"
            strokeOpacity="0.34"
          />
          <ellipse
            cx="98"
            cy="54"
            rx="12"
            ry="6.5"
            transform="rotate(-24 98 54)"
            fill="#ffffff"
            opacity="0.42"
          />
        </g>
      </g>

      {/* Front Ring (occluding sphere) + Champagne Reflection Glint + Front-Phase Satellite */}
      <g transform="rotate(-18 110 70)">
        <path
          ref={frontRingRef}
          d={FRONT_RING_D}
          stroke={`url(#${ringGrad})`}
          strokeWidth="6.5"
          strokeOpacity="0.88"
        />
        <path
          d="M 204 70 A 94 27 0 0 1 16 70"
          stroke="var(--decorative-gold)"
          strokeWidth="0.85"
          strokeOpacity="0.72"
        />
        <circle
          ref={shimmerRef}
          cx="110"
          cy="94"
          r="2"
          fill="var(--decorative-gold)"
          filter={`url(#${glowId})`}
          style={{ opacity: 0 }}
        />
        <circle
          ref={frontSatRef}
          cx="176"
          cy="82"
          r="4.2"
          fill={`url(#${pearlGrad})`}
          stroke="var(--decorative-gold)"
          strokeWidth="0.75"
          style={{ opacity: 1 }}
        />
      </g>

      {/* Two restrained surrounding stars */}
      <circle cx="38" cy="40" r="1.4" fill="var(--decorative-gold)" className="motion-twinkle-a" />
      <path
        d="M 52 102 C 52.4 106 54.2 107.8 58.2 108.2 C 54.2 108.6 52.4 110.4 52 114.4 C 51.6 110.4 49.8 108.6 45.8 108.2 C 49.8 107.8 51.6 106 52 102 Z"
        fill="var(--decorative-gold)"
        className="motion-twinkle-c"
      />
    </svg>
  );
}
