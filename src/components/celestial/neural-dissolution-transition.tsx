"use client";

import { useEffect, useId, useRef } from "react";

// Soft dissolving arc flowing calmly from Research into Contact
const DISSOLVE_PATH_D = "M 1010 18 C 780 62 480 56 196 122";

const DISSOLVE_PARTICLES = [
  { phase: 0.05, speed: 0.032, dy: -6, r: 1.7, tone: "lav" },
  { phase: 0.16, speed: 0.036, dy: 5, r: 1.5, tone: "rose" },
  { phase: 0.28, speed: 0.029, dy: -8, r: 1.3, tone: "gold", desktopOnly: true },
  { phase: 0.41, speed: 0.035, dy: 7, r: 1.6, tone: "lav" },
  { phase: 0.53, speed: 0.031, dy: -4, r: 1.4, tone: "rose" },
  { phase: 0.66, speed: 0.038, dy: 6, r: 1.5, tone: "gold" },
  { phase: 0.78, speed: 0.03, dy: -5, r: 1.2, tone: "lav", desktopOnly: true },
  { phase: 0.89, speed: 0.034, dy: 4, r: 1.3, tone: "rose" },
] as const;

function particleColor(tone: "gold" | "rose" | "lav") {
  if (tone === "gold") return "var(--decorative-gold)";
  if (tone === "rose") return "var(--decorative-rose)";
  return "var(--decorative-lavender)";
}

export function NeuralDissolutionTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  const auroraA = useId();
  const auroraB = useId();
  const arcGrad = useId();
  const glowId = useId();

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;

    const totalLen = path.getTotalLength();
    if (totalLen < 20) return;

    const update = (elapsed: number) => {
      for (let i = 0; i < DISSOLVE_PARTICLES.length; i++) {
        const el = dotRefs.current[i];
        if (!el) continue;
        const p = DISSOLVE_PARTICLES[i];
        const t = (p.phase + elapsed * p.speed) % 1;
        const pt = path.getPointAtLength(t * totalLen);
        const sway = Math.sin(t * Math.PI * 2 + i) * 4;
        const fade = t < 0.12 ? t / 0.12 : t > 0.78 ? (1 - t) / 0.22 : 1;
        el.setAttribute("cx", pt.x.toFixed(1));
        el.setAttribute("cy", (pt.y + p.dy + sway).toFixed(1));
        el.style.opacity = (0.8 * fade).toFixed(2);
      }
    };

    update(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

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
        update(elapsed);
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
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto w-[94%] max-w-[1200px] select-none px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]"
    >
      <svg
        focusable="false"
        viewBox="0 0 1200 144"
        fill="none"
        className="block h-[92px] w-full overflow-visible sm:h-[128px]"
      >
        <defs>
          <radialGradient id={auroraA} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--atmo-lavender)" stopOpacity="0.72" />
            <stop offset="56%" stopColor="var(--atmo-rose)" stopOpacity="0.36" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={auroraB} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--atmo-rose)" stopOpacity="0.58" />
            <stop offset="60%" stopColor="var(--atmo-champagne)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--atmo-rose)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={arcGrad} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-lavender)" stopOpacity="0" />
            <stop offset="22%" stopColor="var(--decorative-lavender)" stopOpacity="0.52" />
            <stop offset="62%" stopColor="var(--decorative-rose)" stopOpacity="0.42" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0" />
          </linearGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Layer 2: Organic Celestial Aurora Light Diffusion */}
        <ellipse
          cx="580"
          cy="74"
          rx="360"
          ry="58"
          fill={`url(#${auroraA})`}
          className="motion-cloud-slow"
        />
        <ellipse
          cx="760"
          cy="62"
          rx="240"
          ry="46"
          fill={`url(#${auroraB})`}
          className="motion-glow-breathe"
        />

        {/* Layer 1: Dissolving neural trajectory & sparse fading nodes */}
        <path ref={pathRef} d={DISSOLVE_PATH_D} stroke={`url(#${arcGrad})`} strokeWidth="0.9" />
        <g stroke="var(--decorative-lavender)" strokeWidth="0.7" strokeOpacity="0.32">
          <line x1="896" y1="36" x2="836" y2="54" />
          <line x1="836" y1="54" x2="778" y2="44" />
        </g>
        <circle cx="896" cy="36" r="1.8" fill="var(--decorative-lavender)" opacity="0.65" />
        <circle cx="836" cy="54" r="2.1" fill="var(--decorative-rose)" opacity="0.62" />
        <circle cx="778" cy="44" r="1.5" fill="var(--decorative-gold)" opacity="0.58" />

        {/* Layer 3: Quiet Starfield entering Contact */}
        <path
          d="M 596 62 C 596.5 66.5 598.5 68.5 603 69 C 598.5 69.5 596.5 71.5 596 76 C 595.5 71.5 593.5 69.5 589 69 C 593.5 68.5 595.5 66.5 596 62 Z"
          fill="var(--decorative-gold)"
          filter={`url(#${glowId})`}
          className="motion-twinkle-a"
        />
        <circle
          cx="340"
          cy="94"
          r="1.5"
          fill="var(--decorative-gold)"
          className="motion-twinkle-b"
        />
        <circle
          cx="468"
          cy="108"
          r="1.3"
          fill="var(--decorative-lavender)"
          className="motion-twinkle-c"
        />

        {/* Animated dissolving stardust particles */}
        {DISSOLVE_PARTICLES.map((p, idx) => (
          <circle
            key={idx}
            ref={(el) => {
              dotRefs.current[idx] = el;
            }}
            cx="600"
            cy="70"
            r={p.r}
            fill={particleColor(p.tone)}
            className={"desktopOnly" in p && p.desktopOnly ? "hidden sm:block" : undefined}
            style={{ opacity: 0 }}
          />
        ))}
      </svg>
    </div>
  );
}
