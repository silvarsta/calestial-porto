"use client";

import { useEffect, useId, useRef } from "react";

// Flowing trajectory gathering from Experience toward the right-side Neural Universe
const NEBULA_TRAIL_D = "M 180 18 C 380 48 560 40 730 78 C 854 106 966 112 1064 134";

const CLUSTER_NODES = [
  { x: 742, y: 78, r: 2.2 },
  { x: 806, y: 66, r: 1.9 },
  { x: 868, y: 98, r: 2.6 },
  { x: 928, y: 82, r: 2.1 },
  { x: 984, y: 114, r: 2.4 },
  { x: 1036, y: 104, r: 1.8 },
] as const;

const GATHERING_DUST = [
  { phase: 0.04, speed: 0.038, dy: -6, r: 1.5, tone: "gold" },
  { phase: 0.14, speed: 0.044, dy: 5, r: 1.7, tone: "rose" },
  { phase: 0.25, speed: 0.036, dy: -8, r: 1.3, tone: "lav", desktopOnly: true },
  { phase: 0.36, speed: 0.042, dy: 7, r: 1.8, tone: "gold" },
  { phase: 0.47, speed: 0.039, dy: -4, r: 1.6, tone: "lav" },
  { phase: 0.58, speed: 0.045, dy: 6, r: 1.5, tone: "rose" },
  { phase: 0.69, speed: 0.037, dy: -7, r: 1.9, tone: "gold", desktopOnly: true },
  { phase: 0.79, speed: 0.043, dy: 4, r: 1.6, tone: "lav" },
  { phase: 0.89, speed: 0.04, dy: -3, r: 1.7, tone: "rose" },
  { phase: 0.31, speed: 0.034, dy: 11, r: 1.2, tone: "lav", desktopOnly: true },
  { phase: 0.63, speed: 0.047, dy: -10, r: 1.3, tone: "gold", desktopOnly: true },
  { phase: 0.84, speed: 0.035, dy: 9, r: 1.3, tone: "rose", desktopOnly: true },
] as const;

function dustFill(tone: "gold" | "rose" | "lav") {
  if (tone === "gold") return "var(--decorative-gold)";
  if (tone === "rose") return "var(--decorative-rose)";
  return "var(--decorative-lavender)";
}

export function CosmicNebulaTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  const mistA = useId();
  const mistB = useId();
  const trailGrad = useId();
  const glowId = useId();

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;

    const totalLen = path.getTotalLength();
    if (totalLen < 20) return;

    const updateDots = (elapsed: number) => {
      for (let i = 0; i < GATHERING_DUST.length; i++) {
        const el = dotRefs.current[i];
        if (!el) continue;
        const d = GATHERING_DUST[i];
        const t = (d.phase + elapsed * d.speed) % 1;
        const pt = path.getPointAtLength(t * totalLen);
        const drift = Math.sin(t * Math.PI * 3 + i) * 3.5;
        const fade = t < 0.1 ? t / 0.1 : t > 0.88 ? (1 - t) / 0.12 : 1;
        el.setAttribute("cx", pt.x.toFixed(1));
        el.setAttribute("cy", (pt.y + d.dy + drift).toFixed(1));
        el.style.opacity = (0.86 * fade).toFixed(2);
      }
    };

    updateDots(0);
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
        updateDots(elapsed);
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
        viewBox="0 0 1200 154"
        fill="none"
        className="block h-[96px] w-full overflow-visible sm:h-[136px]"
      >
        <defs>
          <radialGradient id={mistA} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--atmo-lavender)" stopOpacity="0.82" />
            <stop offset="52%" stopColor="var(--atmo-rose)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={mistB} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--atmo-rose)" stopOpacity="0.65" />
            <stop offset="60%" stopColor="var(--atmo-champagne)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--atmo-rose)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={trailGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
            <stop offset="22%" stopColor="var(--decorative-gold)" stopOpacity="0.52" />
            <stop offset="62%" stopColor="var(--decorative-lavender)" stopOpacity="0.62" />
            <stop offset="90%" stopColor="var(--decorative-rose)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--decorative-rose)" stopOpacity="0" />
          </linearGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Zone 2: Soft translucent cosmic nebula mist concentrating toward right-side Neural Universe */}
        <ellipse
          cx="860"
          cy="94"
          rx="270"
          ry="72"
          fill={`url(#${mistA})`}
          className="motion-cloud-slow"
        />
        <ellipse
          cx="690"
          cy="72"
          rx="210"
          ry="54"
          fill={`url(#${mistB})`}
          className="motion-glow-breathe"
        />

        {/* Zone 1 -> 3: Fine astronomical gathering trajectory */}
        <path ref={pathRef} d={NEBULA_TRAIL_D} stroke={`url(#${trailGrad})`} strokeWidth="0.95" />
        <path
          d="M 260 32 C 460 58 640 52 820 90 C 918 112 996 116 1082 130"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.75"
          strokeDasharray="2.5 7.5"
        />

        {/* Zone 3: Emerging neural cluster fragments on the right */}
        <g stroke="var(--decorative-lavender)" strokeWidth="0.8" strokeOpacity="0.48">
          <line
            x1={CLUSTER_NODES[0].x}
            y1={CLUSTER_NODES[0].y}
            x2={CLUSTER_NODES[1].x}
            y2={CLUSTER_NODES[1].y}
          />
          <line
            x1={CLUSTER_NODES[1].x}
            y1={CLUSTER_NODES[1].y}
            x2={CLUSTER_NODES[2].x}
            y2={CLUSTER_NODES[2].y}
          />
          <line
            x1={CLUSTER_NODES[2].x}
            y1={CLUSTER_NODES[2].y}
            x2={CLUSTER_NODES[3].x}
            y2={CLUSTER_NODES[3].y}
          />
          <line
            x1={CLUSTER_NODES[2].x}
            y1={CLUSTER_NODES[2].y}
            x2={CLUSTER_NODES[4].x}
            y2={CLUSTER_NODES[4].y}
          />
          <line
            x1={CLUSTER_NODES[3].x}
            y1={CLUSTER_NODES[3].y}
            x2={CLUSTER_NODES[5].x}
            y2={CLUSTER_NODES[5].y}
          />
          <line
            x1={CLUSTER_NODES[4].x}
            y1={CLUSTER_NODES[4].y}
            x2={CLUSTER_NODES[5].x}
            y2={CLUSTER_NODES[5].y}
          />
        </g>

        {CLUSTER_NODES.map((n, idx) => (
          <circle
            key={idx}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={idx % 2 === 0 ? "var(--decorative-gold)" : "var(--decorative-rose)"}
            opacity="0.82"
            className={idx === 2 ? "motion-twinkle-a" : idx === 4 ? "motion-twinkle-b" : undefined}
          />
        ))}

        {/* Zone 1: Distant accent star */}
        <path
          d="M 468 42 C 468.5 46.5 470.5 48.5 475 49 C 470.5 49.5 468.5 51.5 468 56 C 467.5 51.5 465.5 49.5 461 49 C 465.5 48.5 467.5 46.5 468 42 Z"
          fill="var(--decorative-gold)"
          filter={`url(#${glowId})`}
          className="motion-twinkle-a"
        />

        {/* Animated gathering cosmic dust */}
        {GATHERING_DUST.map((d, idx) => (
          <circle
            key={idx}
            ref={(el) => {
              dotRefs.current[idx] = el;
            }}
            cx="600"
            cy="70"
            r={d.r}
            fill={dustFill(d.tone)}
            className={"desktopOnly" in d && d.desktopOnly ? "hidden sm:block" : undefined}
            style={{ opacity: 0 }}
          />
        ))}
      </svg>
    </div>
  );
}
