"use client";

import { useEffect, useId, useRef } from "react";

const HORIZON_PATH_D = "M -40 168 Q 780 18 1480 156";
const TICKS = Array.from({ length: 21 }, (_, idx) => idx);

export function AstronomicalStarMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizonRef = useRef<SVGPathElement>(null);
  const tracerRef = useRef<SVGCircleElement>(null);

  const horizonGrad = useId();
  const gridFade = useId();
  const shootGrad = useId();
  const starGlow = useId();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.04 }
    );
    io.observe(el);

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const paused =
        document.hidden || !inView || document.documentElement.dataset.motion === "paused";
      if (!paused && horizonRef.current && tracerRef.current) {
        const len = horizonRef.current.getTotalLength();
        if (len > 40) {
          const cycle = ((now - start) / 1000) % 24;
          const t = cycle / 24;
          const pt = horizonRef.current.getPointAtLength(t * len);
          const fade = t < 0.12 ? t / 0.12 : t > 0.88 ? (1 - t) / 0.12 : 1;
          tracerRef.current.setAttribute("cx", pt.x.toFixed(1));
          tracerRef.current.setAttribute("cy", pt.y.toFixed(1));
          tracerRef.current.style.opacity = (0.9 * fade).toFixed(2);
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
      className="pointer-events-none relative mx-auto -mt-6 w-full max-w-[1440px] overflow-hidden select-none sm:-mt-8"
    >
      <svg
        focusable="false"
        viewBox="0 0 1440 190"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="block h-[130px] w-full sm:h-[168px] lg:h-[190px]"
      >
        <defs>
          <linearGradient id={horizonGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
            <stop offset="16%" stopColor="var(--decorative-gold)" stopOpacity="0.58" />
            <stop offset="56%" stopColor="var(--decorative-gold)" stopOpacity="0.82" />
            <stop offset="86%" stopColor="var(--decorative-lavender)" stopOpacity="0.48" />
            <stop offset="100%" stopColor="var(--decorative-lavender)" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={gridFade} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--decorative-line-soft)" stopOpacity="0" />
            <stop offset="22%" stopColor="var(--decorative-line-soft)" stopOpacity="0.55" />
            <stop offset="78%" stopColor="var(--decorative-line-soft)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--decorative-line-soft)" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={shootGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.92" />
          </linearGradient>

          <filter id={starGlow} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Layer 2: Celestial Latitude Arcs (gentle celestial globe perspective) */}
        <path d="M 40 184 Q 780 62 1400 174" stroke={`url(#${gridFade})`} strokeWidth="0.85" />
        <path
          d="M 140 192 Q 780 104 1320 186"
          stroke={`url(#${gridFade})`}
          strokeWidth="0.75"
          strokeDasharray="4 7"
        />

        {/* Layer 3: Perspective Celestial Longitude Meridians (hidden on smallest phones) */}
        <g
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.7"
          opacity="0.52"
          className="hidden sm:block"
        >
          <path d="M 320 186 Q 410 120 468 92" />
          <path d="M 560 188 Q 618 112 648 76" />
          <path d="M 780 190 L 780 66" />
          <path d="M 1002 188 Q 952 114 918 76" />
          <path d="M 1228 184 Q 1146 122 1084 94" />
        </g>

        {/* Layer 1: Primary Celestial Horizon Arc (off-center apex at x=780) */}
        <path
          ref={horizonRef}
          d={HORIZON_PATH_D}
          stroke={`url(#${horizonGrad})`}
          strokeWidth="1.15"
        />

        {/* Golden Celestial Navigation Trail curving gently from portrait orbit toward Selected Work */}
        <path
          d="M 1018 12 C 920 68 740 124 410 156 C 280 168 180 176 96 184"
          stroke="var(--decorative-gold)"
          strokeWidth="0.9"
          strokeOpacity="0.52"
          strokeDasharray="4 6"
        />
        <rect
          x="408"
          y="154"
          width="4"
          height="4"
          transform="rotate(45 410 156)"
          fill="var(--decorative-gold)"
          fillOpacity="0.72"
        />

        {/* Layer 4: Fine Instrument Measurement Ticks along the celestial arc */}
        <g className="hidden md:block">
          {TICKS.map((idx) => {
            const t = 0.14 + (idx / (TICKS.length - 1)) * 0.72;
            const x = (1 - t) * (1 - t) * -40 + 2 * (1 - t) * t * 780 + t * t * 1480;
            const y = (1 - t) * (1 - t) * 168 + 2 * (1 - t) * t * 18 + t * t * 156;
            const isMajor = idx % 4 === 0;
            const len = isMajor ? 8 : 4;
            return (
              <line
                key={idx}
                x1={x.toFixed(1)}
                y1={(y - len / 2).toFixed(1)}
                x2={x.toFixed(1)}
                y2={(y + len / 2).toFixed(1)}
                stroke="var(--decorative-gold)"
                strokeWidth={isMajor ? "0.95" : "0.65"}
                strokeOpacity={isMajor ? "0.55" : "0.3"}
              />
            );
          })}
        </g>

        {/* Layer 5: Three Curated Miniature Constellation Groups */}
        {/* Left group */}
        <g>
          <path
            d="M 218 148 L 284 126 L 348 144 L 398 118"
            stroke="var(--decorative-line)"
            strokeWidth="0.85"
            strokeOpacity="0.65"
          />
          <circle cx="218" cy="148" r="1.8" fill="var(--decorative-lavender)" />
          <circle
            cx="284"
            cy="126"
            r="2.2"
            fill="var(--decorative-gold)"
            className="motion-twinkle-a"
          />
          <circle cx="348" cy="144" r="1.6" fill="var(--decorative-rose)" />
          <circle
            cx="398"
            cy="118"
            r="2"
            fill="var(--decorative-gold)"
            className="motion-twinkle-c"
          />
        </g>

        {/* Center-right focal 8-point star at coordinate intersection */}
        <g className="motion-twinkle-b">
          <path
            d="M 780 78 L 781.6 88.4 L 792 90 L 781.6 91.6 L 780 102 L 778.4 91.6 L 768 90 L 778.4 88.4 Z"
            fill="var(--decorative-gold)"
            filter={`url(#${starGlow})`}
          />
          <path
            d="M 773 83 L 779 89 L 787 83 L 781 89 L 787 97 L 781 91 L 773 97 L 779 91 Z"
            fill="var(--decorative-gold)"
            fillOpacity="0.52"
          />
        </g>

        {/* Right group */}
        <g>
          <path
            d="M 1036 120 L 1108 104 L 1176 132 L 1248 116"
            stroke="var(--decorative-line)"
            strokeWidth="0.85"
            strokeOpacity="0.65"
          />
          <circle
            cx="1036"
            cy="120"
            r="1.9"
            fill="var(--decorative-gold)"
            className="motion-twinkle-c"
          />
          <circle
            cx="1108"
            cy="104"
            r="2.3"
            fill="var(--decorative-rose)"
            className="motion-twinkle-a"
          />
          <circle cx="1176" cy="132" r="1.7" fill="var(--decorative-lavender)" />
          <circle
            cx="1248"
            cy="116"
            r="2"
            fill="var(--decorative-gold)"
            className="motion-twinkle-b"
          />
        </g>

        {/* Tiny diamond instrument markers */}
        <rect
          x="645"
          y="96"
          width="4"
          height="4"
          transform="rotate(45 647 98)"
          fill="var(--decorative-gold)"
          fillOpacity="0.6"
        />
        <rect
          x="915"
          y="94"
          width="4"
          height="4"
          transform="rotate(45 917 96)"
          fill="var(--decorative-gold)"
          fillOpacity="0.6"
        />

        {/* Independent Traveling Light along Celestial Horizon */}
        <circle
          ref={tracerRef}
          cx="780"
          cy="90"
          r="2.4"
          fill="var(--decorative-gold)"
          filter={`url(#${starGlow})`}
          style={{ opacity: 0 }}
        />

        {/* Occasional Subtle Shooting Star */}
        <line
          x1="1120"
          y1="26"
          x2="950"
          y2="78"
          stroke={`url(#${shootGrad})`}
          strokeWidth="1.4"
          strokeLinecap="round"
          pathLength={1}
          className="motion-shooting-cycle-slow"
        />
      </svg>
    </div>
  );
}
