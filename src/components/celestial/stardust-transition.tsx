"use client";

import { useEffect, useId, useRef } from "react";

// Curved stream guiding eye from lower right (Stellar Hourglass) toward Skills without touching semantic nodes
const STREAM_PATH_D = "M 920 12 C 804 54 662 46 534 78 C 414 108 296 106 168 130";

interface DustSpec {
  readonly phase: number;
  readonly speed: number;
  readonly offsetY: number;
  readonly radius: number;
  readonly tone: "main" | "accent" | "bright";
  readonly desktopOnly?: boolean;
}

const STREAM_DUST: readonly DustSpec[] = [
  { phase: 0.02, speed: 0.042, offsetY: -4, radius: 1.8, tone: "bright" },
  { phase: 0.08, speed: 0.036, offsetY: 5, radius: 1.4, tone: "main" },
  { phase: 0.14, speed: 0.048, offsetY: -7, radius: 1.3, tone: "accent", desktopOnly: true },
  { phase: 0.19, speed: 0.039, offsetY: 2, radius: 1.7, tone: "bright" },
  { phase: 0.25, speed: 0.044, offsetY: 8, radius: 1.2, tone: "main", desktopOnly: true },
  { phase: 0.31, speed: 0.037, offsetY: -5, radius: 1.6, tone: "accent" },
  { phase: 0.37, speed: 0.045, offsetY: 4, radius: 1.5, tone: "main" },
  { phase: 0.43, speed: 0.038, offsetY: -8, radius: 1.2, tone: "bright", desktopOnly: true },
  { phase: 0.49, speed: 0.041, offsetY: 6, radius: 1.7, tone: "main" },
  { phase: 0.55, speed: 0.046, offsetY: -3, radius: 1.4, tone: "accent" },
  { phase: 0.61, speed: 0.035, offsetY: 7, radius: 1.3, tone: "bright", desktopOnly: true },
  { phase: 0.67, speed: 0.043, offsetY: -6, radius: 1.6, tone: "main" },
  { phase: 0.73, speed: 0.039, offsetY: 3, radius: 1.5, tone: "accent" },
  { phase: 0.79, speed: 0.047, offsetY: -4, radius: 1.2, tone: "bright", desktopOnly: true },
  { phase: 0.85, speed: 0.036, offsetY: 5, radius: 1.5, tone: "main" },
  { phase: 0.91, speed: 0.041, offsetY: -2, radius: 1.3, tone: "accent" },
  { phase: 0.11, speed: 0.034, offsetY: 10, radius: 1.1, tone: "main", desktopOnly: true },
  { phase: 0.28, speed: 0.049, offsetY: -10, radius: 1.1, tone: "bright", desktopOnly: true },
  { phase: 0.52, speed: 0.033, offsetY: 11, radius: 1.1, tone: "accent", desktopOnly: true },
  { phase: 0.76, speed: 0.045, offsetY: -9, radius: 1.2, tone: "main", desktopOnly: true },
];

// Delicate decorative constellation near the dissolving tail (strictly decorative, fades before Skills)
const TAIL_NODES = [
  { x: 452, y: 92, r: 2.3 },
  { x: 382, y: 76, r: 1.9 },
  { x: 326, y: 108, r: 2.5 },
  { x: 256, y: 94, r: 1.8 },
  { x: 196, y: 124, r: 1.6 },
] as const;

function dustTone(tone: DustSpec["tone"]): string {
  if (tone === "bright") return "var(--hg-sand-bright)";
  if (tone === "accent") return "var(--hg-sand-accent)";
  return "var(--hg-sand-main)";
}

export function StardustTransition() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  const streamGrad = useId();
  const tailGrad = useId();
  const glowId = useId();

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;

    const totalLen = path.getTotalLength();
    if (totalLen < 20) return;

    const positionDots = (elapsed: number) => {
      for (let i = 0; i < STREAM_DUST.length; i++) {
        const el = dotRefs.current[i];
        if (!el) continue;
        const spec = STREAM_DUST[i];
        const t = (spec.phase + elapsed * spec.speed) % 1;
        const pt = path.getPointAtLength(t * totalLen);
        const wave = Math.sin(t * Math.PI * 3 + i) * 3.5;
        const fade = t < 0.1 ? t / 0.1 : t > 0.82 ? (1 - t) / 0.18 : 1;
        el.setAttribute("cx", pt.x.toFixed(1));
        el.setAttribute("cy", (pt.y + spec.offsetY + wave).toFixed(1));
        el.style.opacity = (0.86 * fade).toFixed(2);
      }
    };

    // Place deterministic initial positions immediately (also serves static paused/reduced-motion state)
    positionDots(0);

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
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      const paused =
        document.hidden || !inView || document.documentElement.dataset.motion === "paused";
      if (!paused) {
        elapsed += dt;
        positionDots(elapsed);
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
      className="pointer-events-none relative mx-auto w-[92%] max-w-[1160px] select-none px-[var(--gutter-mobile)] md:px-[var(--gutter-tablet)] lg:px-[var(--gutter-desktop)]"
    >
      <svg
        focusable="false"
        viewBox="0 0 1160 148"
        fill="none"
        className="block h-[88px] w-full overflow-visible sm:h-[120px]"
      >
        <defs>
          <linearGradient id={streamGrad} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0" />
            <stop offset="18%" stopColor="var(--hg-sand-main)" stopOpacity="0.62" />
            <stop offset="58%" stopColor="var(--hg-sand-accent)" stopOpacity="0.48" />
            <stop offset="86%" stopColor="var(--decorative-lavender)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--decorative-lavender)" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={tailGrad} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.58" />
            <stop offset="100%" stopColor="var(--decorative-lavender)" stopOpacity="0.14" />
          </linearGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Primary curved stardust trajectory */}
        <path ref={pathRef} d={STREAM_PATH_D} stroke={`url(#${streamGrad})`} strokeWidth="0.95" />

        {/* Quiet secondary whisper dotted filament */}
        <path
          d="M 884 26 C 742 74 584 62 436 96 C 350 116 266 114 188 134"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.75"
          strokeDasharray="2.5 7.5"
        />

        {/* Delicate decorative constellation emerging from the stardust tail */}
        <g stroke={`url(#${tailGrad})`} strokeWidth="0.8">
          <line
            x1={TAIL_NODES[0].x}
            y1={TAIL_NODES[0].y}
            x2={TAIL_NODES[1].x}
            y2={TAIL_NODES[1].y}
          />
          <line
            x1={TAIL_NODES[1].x}
            y1={TAIL_NODES[1].y}
            x2={TAIL_NODES[2].x}
            y2={TAIL_NODES[2].y}
          />
          <line
            x1={TAIL_NODES[2].x}
            y1={TAIL_NODES[2].y}
            x2={TAIL_NODES[3].x}
            y2={TAIL_NODES[3].y}
          />
          <line
            x1={TAIL_NODES[3].x}
            y1={TAIL_NODES[3].y}
            x2={TAIL_NODES[4].x}
            y2={TAIL_NODES[4].y}
          />
          <line
            x1={TAIL_NODES[0].x}
            y1={TAIL_NODES[0].y}
            x2={TAIL_NODES[2].x}
            y2={TAIL_NODES[2].y}
            strokeDasharray="2 5"
            strokeOpacity="0.5"
          />
        </g>

        {TAIL_NODES.map((node, idx) => (
          <circle
            key={idx}
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={idx % 2 === 0 ? "var(--decorative-gold)" : "var(--hg-sand-accent)"}
            opacity={0.85 - idx * 0.12}
            className={idx === 2 ? "motion-twinkle-a" : idx === 0 ? "motion-twinkle-b" : undefined}
          />
        ))}

        {/* Small 4-point star marking the moment stardust crystallizes */}
        <path
          d="M 564 62 C 564.5 66.5 566.5 68.5 571 69 C 566.5 69.5 564.5 71.5 564 76 C 563.5 71.5 561.5 69.5 557 69 C 561.5 68.5 563.5 66.5 564 62 Z"
          fill="var(--decorative-gold)"
          filter={`url(#${glowId})`}
          className="motion-twinkle-a"
        />

        {/* Animated celestial stardust particles drifting from hourglass to Skills */}
        {STREAM_DUST.map((spec, idx) => (
          <circle
            key={idx}
            ref={(el) => {
              dotRefs.current[idx] = el;
            }}
            cx="534"
            cy="78"
            r={spec.radius}
            fill={dustTone(spec.tone)}
            className={spec.desktopOnly ? "hidden sm:block" : undefined}
            style={{ opacity: 0 }}
          />
        ))}
      </svg>
    </div>
  );
}
