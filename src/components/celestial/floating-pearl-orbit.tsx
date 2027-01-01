"use client";

import { useEffect, useId, useRef } from "react";

// Asymmetric tilted elliptical arc guiding eye from Selected Work (upper-right) to About Me (lower-left)
const PRIMARY_ORBIT_D = "M 860 34 C 660 66 360 88 84 128";

export function FloatingPearlOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const travelerRef = useRef<SVGCircleElement>(null);
  const movingPearlRef = useRef<SVGCircleElement>(null);

  const orbitGrad = useId();
  const pearlMain = useId();
  const pearlSmall = useId();
  const haloGrad = useId();
  const glowId = useId();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const paused =
        document.hidden || !inView || document.documentElement.dataset.motion === "paused";
      if (!paused && pathRef.current) {
        const elapsed = (now - start) / 1000;
        const len = pathRef.current.getTotalLength();

        if (len > 40) {
          // Traveling golden light along exact primary orbital path (16s cycle)
          if (travelerRef.current) {
            const t = (elapsed % 16) / 16;
            const pt = pathRef.current.getPointAtLength(t * len);
            const fade = t < 0.14 ? t / 0.14 : t > 0.86 ? (1 - t) / 0.14 : 1;
            travelerRef.current.setAttribute("cx", pt.x.toFixed(1));
            travelerRef.current.setAttribute("cy", pt.y.toFixed(1));
            travelerRef.current.style.opacity = (0.92 * fade).toFixed(2);
          }

          // Supporting Pearl 01 gliding gently along a quiet right-side orbital segment (36s)
          if (movingPearlRef.current) {
            const wave = 0.24 + Math.sin((elapsed / 36) * Math.PI * 2) * 0.08;
            const pt = pathRef.current.getPointAtLength(wave * len);
            movingPearlRef.current.setAttribute("cx", pt.x.toFixed(1));
            movingPearlRef.current.setAttribute("cy", pt.y.toFixed(1));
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
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto my-2 w-[88%] max-w-[860px] select-none sm:my-4 sm:w-[72%]"
    >
      <svg
        focusable="false"
        viewBox="0 0 920 154"
        fill="none"
        className="block h-[106px] w-full overflow-visible sm:h-[136px]"
      >
        <defs>
          <linearGradient id={orbitGrad} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
            <stop offset="22%" stopColor="var(--decorative-gold)" stopOpacity="0.65" />
            <stop offset="56%" stopColor="var(--decorative-gold)" stopOpacity="0.82" />
            <stop offset="86%" stopColor="var(--decorative-rose)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0" />
          </linearGradient>

          <radialGradient id={haloGrad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--atmo-rose)" stopOpacity="0.68" />
            <stop offset="55%" stopColor="var(--atmo-lavender)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={pearlMain} cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="38%" stopColor="var(--illus-moon-light)" />
            <stop offset="76%" stopColor="var(--illus-moon-mid)" />
            <stop offset="100%" stopColor="var(--decorative-lavender)" />
          </radialGradient>

          <radialGradient id={pearlSmall} cx="34%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="58%" stopColor="var(--illus-moon-mid)" />
            <stop offset="100%" stopColor="var(--decorative-rose)" />
          </radialGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft atmospheric glow behind central pearl */}
        <ellipse
          cx="474"
          cy="82"
          rx="148"
          ry="64"
          fill={`url(#${haloGrad})`}
          className="motion-glow-breathe"
        />

        {/* Quiet Secondary Partial Dotted Arc at contrasting angle */}
        <path
          d="M 744 68 C 580 54 404 92 224 102"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.8"
          strokeDasharray="3 7"
        />

        {/* Primary Champagne Orbital Curve */}
        <path ref={pathRef} d={PRIMARY_ORBIT_D} stroke={`url(#${orbitGrad})`} strokeWidth="0.95" />

        {/* Subtle astronomical measurement ticks along arc */}
        <g
          stroke="var(--decorative-gold)"
          strokeOpacity="0.4"
          strokeWidth="0.75"
          className="hidden sm:block"
        >
          <line x1="342" y1="90" x2="342" y2="98" />
          <line x1="606" y1="62" x2="606" y2="70" />
        </g>

        {/* Traveling Golden Light along exact primary orbit */}
        <circle
          ref={travelerRef}
          cx="474"
          cy="82"
          r="2.4"
          fill="var(--decorative-gold)"
          filter={`url(#${glowId})`}
          style={{ opacity: 0 }}
        />

        {/* Central Luminous Pearl with delicate partial ring */}
        <g transform="translate(474 82)">
          <path
            d="M -36 10 A 38 13 -14 0 1 36 -10"
            stroke="var(--decorative-gold)"
            strokeWidth="0.8"
            strokeOpacity="0.52"
          />
          <circle
            cx="0"
            cy="0"
            r="22"
            fill={`url(#${pearlMain})`}
            stroke="var(--decorative-gold)"
            strokeWidth="0.9"
            strokeOpacity="0.72"
            className="motion-glow-breathe"
          />
          <ellipse
            cx="-7"
            cy="-8"
            rx="7"
            ry="4"
            transform="rotate(-28 -7 -8)"
            fill="#ffffff"
            opacity="0.65"
          />
          <path
            d="M 36 -10 A 38 13 -14 0 1 -36 10"
            stroke="var(--decorative-gold)"
            strokeWidth="0.9"
            strokeOpacity="0.78"
          />
        </g>

        {/* Supporting Pearl 01 (gliding smoothly along right orbital segment) */}
        <circle
          ref={movingPearlRef}
          cx="676"
          cy="58"
          r="9"
          fill={`url(#${pearlSmall})`}
          stroke="var(--glass-rim)"
          strokeWidth="0.8"
        />

        {/* Supporting Pearl 02 (anchored on lower-left arc guiding toward About Me) */}
        <circle
          cx="228"
          cy="110"
          r="6.5"
          fill={`url(#${pearlSmall})`}
          stroke="var(--glass-rim)"
          strokeWidth="0.75"
          className="motion-twinkle-b"
        />

        {/* Two restrained custom stars & tiny diamond accent */}
        <path
          d="M 358 58 C 358.6 63 360.8 65.2 365.8 65.8 C 360.8 66.4 358.6 68.6 358 73.6 C 357.4 68.6 355.2 66.4 350.2 65.8 C 355.2 65.2 357.4 63 358 58 Z"
          fill="var(--decorative-gold)"
          filter={`url(#${glowId})`}
          className="motion-twinkle-a"
        />
        <rect
          x="592"
          y="96"
          width="4.5"
          height="4.5"
          transform="rotate(45 594.25 98.25)"
          fill="var(--decorative-gold)"
          fillOpacity="0.65"
          className="motion-twinkle-c"
        />
        <circle
          cx="152"
          cy="120"
          r="1.6"
          fill="var(--decorative-gold)"
          className="motion-twinkle-a"
        />
      </svg>
    </div>
  );
}
