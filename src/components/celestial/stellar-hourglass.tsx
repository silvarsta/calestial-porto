"use client";

import { useEffect, useId, useRef } from "react";

interface StellarHourglassProps {
  readonly className?: string;
}

const CHAMBER_D = [
  "M 128 94",
  "C 118 130 122 162 150 184",
  "C 168 197 183 203 183.5 210",
  "C 183 217 168 223 150 236",
  "C 122 258 118 290 128 326",
  "L 252 326",
  "C 262 290 258 258 230 236",
  "C 212 223 197 217 196.5 210",
  "C 197 203 212 197 230 184",
  "C 258 162 262 130 252 94",
  "Z",
].join(" ");

const BACK_ORBIT_D = "M 32 210 A 158 52 0 0 1 348 210";
const FRONT_ORBIT_D = "M 348 210 A 158 52 0 0 1 32 210";

interface GrainSpec {
  readonly phase: number;
  readonly speed: number;
  readonly spread: number;
  readonly radius: number;
  readonly tone: "main" | "accent" | "bright";
}

const FALLING_GRAINS: readonly GrainSpec[] = [
  { phase: 0.02, speed: 0.24, spread: -0.4, radius: 1.5, tone: "bright" },
  { phase: 0.07, speed: 0.21, spread: 0.8, radius: 1.2, tone: "main" },
  { phase: 0.12, speed: 0.26, spread: -1.1, radius: 1.4, tone: "accent" },
  { phase: 0.17, speed: 0.22, spread: 0.3, radius: 1.6, tone: "bright" },
  { phase: 0.22, speed: 0.25, spread: -0.7, radius: 1.1, tone: "main" },
  { phase: 0.27, speed: 0.2, spread: 1.2, radius: 1.5, tone: "main" },
  { phase: 0.32, speed: 0.23, spread: -0.2, radius: 1.3, tone: "bright" },
  { phase: 0.37, speed: 0.27, spread: 0.9, radius: 1.2, tone: "accent" },
  { phase: 0.42, speed: 0.21, spread: -1.3, radius: 1.6, tone: "main" },
  { phase: 0.47, speed: 0.24, spread: 0.5, radius: 1.1, tone: "bright" },
  { phase: 0.52, speed: 0.22, spread: -0.6, radius: 1.5, tone: "main" },
  { phase: 0.57, speed: 0.26, spread: 1.1, radius: 1.3, tone: "accent" },
  { phase: 0.62, speed: 0.2, spread: -0.9, radius: 1.4, tone: "bright" },
  { phase: 0.67, speed: 0.25, spread: 0.4, radius: 1.2, tone: "main" },
  { phase: 0.72, speed: 0.23, spread: -0.3, radius: 1.7, tone: "bright" },
  { phase: 0.77, speed: 0.21, spread: 1.0, radius: 1.1, tone: "main" },
  { phase: 0.82, speed: 0.26, spread: -1.0, radius: 1.4, tone: "accent" },
  { phase: 0.87, speed: 0.22, spread: 0.6, radius: 1.5, tone: "main" },
  { phase: 0.92, speed: 0.24, spread: -0.5, radius: 1.2, tone: "bright" },
  { phase: 0.96, speed: 0.21, spread: 0.7, radius: 1.3, tone: "accent" },
  { phase: 0.15, speed: 0.19, spread: -1.5, radius: 1.0, tone: "main" },
  { phase: 0.44, speed: 0.28, spread: 1.4, radius: 1.1, tone: "bright" },
  { phase: 0.69, speed: 0.19, spread: -1.2, radius: 1.0, tone: "accent" },
  { phase: 0.89, speed: 0.27, spread: 1.3, radius: 1.2, tone: "main" },
];

const STAR_GRAINS = [
  { phase: 0.18, speed: 0.18, spread: -0.5 },
  { phase: 0.54, speed: 0.17, spread: 0.6 },
  { phase: 0.84, speed: 0.19, spread: -0.3 },
] as const;

const IMPACT_SPARKS = [
  { phase: 0.0, dx: -7, dy: -4, r: 1.3 },
  { phase: 0.28, dx: 6, dy: -5, r: 1.2 },
  { phase: 0.55, dx: -3, dy: -8, r: 1.4 },
  { phase: 0.79, dx: 9, dy: -2, r: 1.1 },
] as const;

function grainPosition(u: number, spread: number) {
  const y = 202 + 86 * (0.28 * u + 0.72 * u * u);
  const scatter = u > 0.65 ? (u - 0.65) * 14 : 0;
  const x = 190 + spread * (1.4 + scatter * 0.55);
  const opacity = u < 0.08 ? u / 0.08 : u > 0.9 ? (1 - u) / 0.1 : 0.92;
  return { x, y, opacity };
}

function toneVar(tone: GrainSpec["tone"]): string {
  if (tone === "bright") return "var(--hg-sand-bright)";
  if (tone === "accent") return "var(--hg-sand-accent)";
  return "var(--hg-sand-main)";
}

export function StellarHourglass({ className = "" }: StellarHourglassProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const backOrbitRef = useRef<SVGPathElement>(null);
  const frontOrbitRef = useRef<SVGPathElement>(null);
  const backMarkerRef = useRef<SVGCircleElement>(null);
  const frontMarkerRef = useRef<SVGCircleElement>(null);
  const grainRefs = useRef<(SVGCircleElement | null)[]>([]);
  const starGrainRefs = useRef<(SVGGElement | null)[]>([]);
  const sparkRefs = useRef<(SVGCircleElement | null)[]>([]);
  const sheenRef = useRef<SVGGElement>(null);

  const chamberClip = useId();
  const haloGrad = useId();
  const brassHGrad = useId();
  const brassVGrad = useId();
  const brassPlateGrad = useId();
  const glassGrad = useId();
  const sandUpperGrad = useId();
  const sandLowerGrad = useId();
  const orbitGrad = useId();
  const glowId = useId();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerCurrentX = 0;
    let pointerCurrentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (document.documentElement.dataset.motion === "paused" || prefersReduced) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTargetX = Math.max(-1, Math.min(1, nx)) * 4.5;
      pointerTargetY = Math.max(-1, Math.min(1, ny)) * 3.5;
    };

    const onPointerLeave = () => {
      pointerTargetX = 0;
      pointerTargetY = 0;
    };

    if (finePointer && !prefersReduced) {
      wrap.addEventListener("pointermove", onPointerMove, { passive: true });
      wrap.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    if (prefersReduced) {
      return () => {
        io.disconnect();
      };
    }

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

        // Falling stardust grains through the narrow neck
        for (let i = 0; i < FALLING_GRAINS.length; i++) {
          const el = grainRefs.current[i];
          if (!el) continue;
          const spec = FALLING_GRAINS[i];
          const u = (spec.phase + elapsed * spec.speed) % 1;
          const pos = grainPosition(u, spec.spread);
          el.setAttribute("cx", pos.x.toFixed(1));
          el.setAttribute("cy", pos.y.toFixed(1));
          el.style.opacity = pos.opacity.toFixed(2);
        }

        // Occasional tiny 4-point star grains descending gently
        for (let i = 0; i < STAR_GRAINS.length; i++) {
          const el = starGrainRefs.current[i];
          if (!el) continue;
          const spec = STAR_GRAINS[i];
          const u = (spec.phase + elapsed * spec.speed) % 1;
          const pos = grainPosition(u, spec.spread);
          el.setAttribute("transform", `translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)})`);
          el.style.opacity = (pos.opacity * 0.95).toFixed(2);
        }

        // Subtle impact sparkles blooming softly on the lower sand apex
        for (let i = 0; i < IMPACT_SPARKS.length; i++) {
          const el = sparkRefs.current[i];
          if (!el) continue;
          const sp = IMPACT_SPARKS[i];
          const u = (sp.phase + elapsed * 0.42) % 1;
          const rise = Math.sin(u * Math.PI);
          el.setAttribute("cx", (190 + sp.dx * (0.4 + u * 0.8)).toFixed(1));
          el.setAttribute("cy", (286 + sp.dy * rise).toFixed(1));
          el.style.opacity = (rise * 0.78).toFixed(2);
        }

        // 3D-occluded orbital marker traveling along the astronomical ring (46s cycle)
        if (backOrbitRef.current && frontOrbitRef.current) {
          const cycle = (elapsed % 46) / 46;
          if (cycle < 0.5) {
            const pt = backOrbitRef.current.getPointAtLength(
              cycle * 2 * backOrbitRef.current.getTotalLength()
            );
            if (backMarkerRef.current) {
              backMarkerRef.current.setAttribute("cx", pt.x.toFixed(1));
              backMarkerRef.current.setAttribute("cy", pt.y.toFixed(1));
              backMarkerRef.current.style.opacity = "0.78";
            }
            if (frontMarkerRef.current) frontMarkerRef.current.style.opacity = "0";
          } else {
            const pt = frontOrbitRef.current.getPointAtLength(
              (cycle - 0.5) * 2 * frontOrbitRef.current.getTotalLength()
            );
            if (frontMarkerRef.current) {
              frontMarkerRef.current.setAttribute("cx", pt.x.toFixed(1));
              frontMarkerRef.current.setAttribute("cy", pt.y.toFixed(1));
              frontMarkerRef.current.style.opacity = "1";
            }
            if (backMarkerRef.current) backMarkerRef.current.style.opacity = "0";
          }
        }

        // Subtle glass specular shift on desktop pointer hover
        if (sheenRef.current) {
          pointerCurrentX += (pointerTargetX - pointerCurrentX) * 0.08;
          pointerCurrentY += (pointerTargetY - pointerCurrentY) * 0.08;
          sheenRef.current.setAttribute(
            "transform",
            `translate(${pointerCurrentX.toFixed(2)} ${pointerCurrentY.toFixed(2)})`
          );
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      if (finePointer) {
        wrap.removeEventListener("pointermove", onPointerMove);
        wrap.removeEventListener("pointerleave", onPointerLeave);
      }
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className={`relative select-none ${className}`.trim()}>
      <svg
        focusable="false"
        viewBox="0 0 380 420"
        fill="none"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <clipPath id={chamberClip}>
            <path d={CHAMBER_D} />
          </clipPath>

          <radialGradient id={haloGrad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--atmo-rose)" stopOpacity="0.72" />
            <stop offset="56%" stopColor="var(--atmo-lavender)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={brassHGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--hg-brass-dark)" />
            <stop offset="28%" stopColor="var(--hg-brass-light)" />
            <stop offset="55%" stopColor="var(--hg-brass-rim)" />
            <stop offset="80%" stopColor="var(--hg-brass-mid)" />
            <stop offset="100%" stopColor="var(--hg-brass-dark)" />
          </linearGradient>

          <linearGradient id={brassVGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--hg-brass-rim)" />
            <stop offset="45%" stopColor="var(--hg-brass-mid)" />
            <stop offset="100%" stopColor="var(--hg-brass-dark)" />
          </linearGradient>

          <linearGradient id={brassPlateGrad} x1="12%" y1="0%" x2="88%" y2="100%">
            <stop offset="0%" stopColor="var(--hg-brass-rim)" />
            <stop offset="35%" stopColor="var(--hg-brass-light)" />
            <stop offset="72%" stopColor="var(--hg-brass-mid)" />
            <stop offset="100%" stopColor="var(--hg-brass-dark)" />
          </linearGradient>

          <linearGradient id={glassGrad} x1="8%" y1="12%" x2="92%" y2="88%">
            <stop offset="0%" stopColor="var(--hg-glass-highlight)" stopOpacity="0.32" />
            <stop offset="32%" stopColor="var(--hg-glass-rose)" />
            <stop offset="70%" stopColor="var(--hg-glass-lav)" />
            <stop offset="100%" stopColor="var(--hg-glass-rose)" stopOpacity="0.16" />
          </linearGradient>

          <linearGradient id={sandUpperGrad} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="var(--hg-sand-accent)" stopOpacity="0.72" />
            <stop offset="52%" stopColor="var(--hg-sand-main)" stopOpacity="0.92" />
            <stop offset="100%" stopColor="var(--hg-sand-bright)" stopOpacity="0.96" />
          </linearGradient>

          <radialGradient id={sandLowerGrad} cx="50%" cy="30%" r="72%">
            <stop offset="0%" stopColor="var(--hg-sand-bright)" stopOpacity="0.98" />
            <stop offset="54%" stopColor="var(--hg-sand-main)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--hg-sand-accent)" stopOpacity="0.76" />
          </radialGradient>

          <linearGradient id={orbitGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.16" />
            <stop offset="28%" stopColor="var(--decorative-gold)" stopOpacity="0.72" />
            <stop offset="56%" stopColor="var(--hg-brass-rim)" stopOpacity="0.82" />
            <stop offset="84%" stopColor="var(--decorative-rose)" stopOpacity="0.52" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.16" />
          </linearGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft atmospheric aura & grounded contact shadow */}
        <circle
          cx="190"
          cy="210"
          r="156"
          fill={`url(#${haloGrad})`}
          className="motion-glow-breathe"
        />
        <ellipse cx="190" cy="364" rx="92" ry="12" fill="var(--hg-shadow)" />

        {/* Back astronomical orbital arcs (occluded behind hourglass) */}
        <g transform="rotate(-22 190 210)">
          <path
            ref={backOrbitRef}
            d={BACK_ORBIT_D}
            stroke={`url(#${orbitGrad})`}
            strokeWidth="1"
            strokeOpacity="0.62"
          />
          <path
            d="M 52 210 A 138 42 0 0 1 328 210"
            stroke="var(--decorative-line-soft)"
            strokeWidth="0.8"
            strokeDasharray="3 7"
          />
          <circle
            ref={backMarkerRef}
            cx="326"
            cy="192"
            r="3"
            fill="var(--hg-brass-rim)"
            stroke="var(--decorative-gold)"
            strokeWidth="0.6"
            style={{ opacity: 0 }}
          />
        </g>

        {/* Rear center supporting pillar (recessed behind glass for depth) */}
        <g opacity="0.45">
          <rect x="187.5" y="92" width="5" height="236" fill={`url(#${brassHGrad})`} />
          <ellipse cx="190" cy="210" rx="5.5" ry="2.5" fill="var(--hg-brass-mid)" />
        </g>

        {/* Translucent rose-quartz & lavender glass chamber body */}
        <path d={CHAMBER_D} fill={`url(#${glassGrad})`} />

        {/* Clipped Celestial Sand & Independent Falling Stardust Simulation */}
        <g clipPath={`url(#${chamberClip})`}>
          {/* Upper celestial sand reservoir with concave center funnel */}
          <path
            d="M 116 146 Q 154 140 190 156 Q 226 140 264 146 L 264 206 L 116 206 Z"
            fill={`url(#${sandUpperGrad})`}
          />
          <path
            d="M 122 146 Q 156 141 190 156 Q 224 141 258 146"
            stroke="var(--hg-sand-bright)"
            strokeWidth="1.2"
            strokeOpacity="0.72"
            fill="none"
          />
          {/* Subtle glowing filament through the narrow waist */}
          <line
            x1="190"
            y1="196"
            x2="190"
            y2="288"
            stroke="var(--hg-sand-bright)"
            strokeWidth="1.15"
            strokeOpacity="0.45"
          />

          {/* Lower accumulating conical celestial sand pile */}
          <path
            d="M 114 330 Q 156 312 190 282 Q 224 312 266 330 Z"
            fill={`url(#${sandLowerGrad})`}
          />
          <ellipse
            cx="190"
            cy="285"
            rx="16"
            ry="5"
            fill="var(--hg-sand-bright)"
            opacity="0.38"
            className="motion-glow-breathe"
          />
          {/* Settled luminous specks within lower mound */}
          <circle cx="172" cy="309" r="1.2" fill="var(--hg-sand-bright)" opacity="0.78" />
          <circle cx="206" cy="312" r="1.1" fill="var(--hg-sand-bright)" opacity="0.72" />
          <circle cx="188" cy="300" r="1.3" fill="var(--hg-sand-bright)" opacity="0.86" />
          <circle cx="158" cy="318" r="1" fill="var(--hg-sand-accent)" opacity="0.7" />
          <circle cx="220" cy="317" r="1.1" fill="var(--hg-sand-accent)" opacity="0.7" />

          {/* Pooled falling stardust grains */}
          {FALLING_GRAINS.map((spec, idx) => {
            const init = grainPosition(spec.phase, spec.spread);
            return (
              <circle
                key={idx}
                ref={(el) => {
                  grainRefs.current[idx] = el;
                }}
                cx={init.x.toFixed(1)}
                cy={init.y.toFixed(1)}
                r={spec.radius}
                fill={toneVar(spec.tone)}
                style={{ opacity: init.opacity }}
              />
            );
          })}

          {/* Tiny 4-point star grains drifting through the neck */}
          {STAR_GRAINS.map((spec, idx) => {
            const init = grainPosition(spec.phase, spec.spread);
            return (
              <g
                key={idx}
                ref={(el) => {
                  starGrainRefs.current[idx] = el;
                }}
                transform={`translate(${init.x.toFixed(1)} ${init.y.toFixed(1)})`}
                style={{ opacity: init.opacity * 0.95 }}
              >
                <path
                  d="M 0 -3.4 C 0.3 -1.2 1.2 -0.3 3.4 0 C 1.2 0.3 0.3 1.2 0 3.4 C -0.3 1.2 -1.2 0.3 -3.4 0 C -1.2 -0.3 -0.3 -1.2 0 -3.4 Z"
                  fill="var(--hg-sand-bright)"
                />
              </g>
            );
          })}

          {/* Impact sparkles near lower mound apex */}
          {IMPACT_SPARKS.map((sp, idx) => (
            <circle
              key={idx}
              ref={(el) => {
                sparkRefs.current[idx] = el;
              }}
              cx={(190 + sp.dx * 0.5).toFixed(1)}
              cy={(286 + sp.dy * 0.5).toFixed(1)}
              r={sp.r}
              fill="var(--hg-sand-bright)"
              style={{ opacity: 0.45 }}
            />
          ))}
        </g>

        {/* Glass chamber crisp edge, waist collar & subtle pointer-reactive specular sheen */}
        <path d={CHAMBER_D} stroke="var(--hg-glass-edge)" strokeWidth="1.25" />
        <g ref={sheenRef}>
          {/* Primary curved left specular highlight */}
          <path
            d="M 136 108 C 128 134 132 158 153 176"
            stroke="var(--hg-glass-highlight)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
          <path
            d="M 148 246 C 130 264 128 290 136 314"
            stroke="var(--hg-glass-highlight)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.58"
          />
          {/* Secondary right rim reflection */}
          <path
            d="M 244 114 C 250 136 246 156 232 172"
            stroke="var(--hg-glass-highlight)"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.42"
          />
          <path
            d="M 234 252 C 248 268 250 288 244 312"
            stroke="var(--hg-glass-highlight)"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeOpacity="0.38"
          />
        </g>

        {/* Delicate brass neck collar */}
        <ellipse
          cx="190"
          cy="210"
          rx="11.5"
          ry="3.4"
          fill={`url(#${brassHGrad})`}
          stroke="var(--hg-brass-rim)"
          strokeWidth="0.6"
        />

        {/* Front Left & Right Slender Brass Pillars with turned collars */}
        {[108, 272].map((px) => (
          <g key={px}>
            <rect x={px - 3} y="88" width="6" height="244" rx="2" fill={`url(#${brassHGrad})`} />
            <ellipse cx={px} cy="112" rx="5.5" ry="2.6" fill={`url(#${brassPlateGrad})`} />
            <ellipse cx={px} cy="210" rx="6.2" ry="3.2" fill={`url(#${brassPlateGrad})`} />
            <ellipse cx={px} cy="308" rx="5.5" ry="2.6" fill={`url(#${brassPlateGrad})`} />
            <circle cx={px} cy="72" r="3.4" fill={`url(#${brassPlateGrad})`} />
            <circle cx={px} cy="348" r="3.4" fill={`url(#${brassPlateGrad})`} />
          </g>
        ))}

        {/* Top Engraved Elliptical Brass Cap */}
        <g>
          <ellipse cx="190" cy="92" rx="94" ry="15" fill={`url(#${brassVGrad})`} />
          <ellipse
            cx="190"
            cy="84"
            rx="94"
            ry="15"
            fill={`url(#${brassPlateGrad})`}
            stroke="var(--hg-brass-rim)"
            strokeWidth="0.9"
          />
          <ellipse
            cx="190"
            cy="84"
            rx="80"
            ry="10.5"
            stroke="var(--hg-brass-dark)"
            strokeWidth="0.7"
            strokeOpacity="0.48"
          />
          {/* Fine astronomical ticks & central star engraving */}
          <g stroke="var(--hg-brass-dark)" strokeWidth="0.75" strokeOpacity="0.52">
            <line x1="126" y1="84" x2="134" y2="84" />
            <line x1="246" y1="84" x2="254" y2="84" />
            <line x1="158" y1="76" x2="161" y2="79" />
            <line x1="222" y1="76" x2="219" y2="79" />
          </g>
          <path
            d="M 190 79.5 L 191.2 83 L 194.8 84 L 191.2 85 L 190 88.5 L 188.8 85 L 185.2 84 L 188.8 83 Z"
            fill="var(--hg-brass-dark)"
            opacity="0.58"
          />
        </g>

        {/* Bottom Engraved Elliptical Brass Base */}
        <g>
          <ellipse cx="190" cy="338" rx="98" ry="16" fill={`url(#${brassVGrad})`} />
          <ellipse
            cx="190"
            cy="330"
            rx="96"
            ry="15"
            fill={`url(#${brassPlateGrad})`}
            stroke="var(--hg-brass-rim)"
            strokeWidth="0.9"
          />
          <ellipse
            cx="190"
            cy="330"
            rx="82"
            ry="10.5"
            stroke="var(--hg-brass-dark)"
            strokeWidth="0.7"
            strokeOpacity="0.48"
          />
          <g stroke="var(--hg-brass-dark)" strokeWidth="0.75" strokeOpacity="0.5">
            <line x1="124" y1="330" x2="132" y2="330" />
            <line x1="248" y1="330" x2="256" y2="330" />
            <line x1="190" y1="337" x2="190" y2="341" />
          </g>
        </g>

        {/* Front Astronomical Orbital Arc (occluding hourglass cleanly) + Moving Marker */}
        <g transform="rotate(-22 190 210)">
          <path
            ref={frontOrbitRef}
            d={FRONT_ORBIT_D}
            stroke={`url(#${orbitGrad})`}
            strokeWidth="1.1"
            strokeOpacity="0.88"
          />
          <circle
            ref={frontMarkerRef}
            cx="190"
            cy="262"
            r="3.4"
            fill="var(--hg-brass-rim)"
            stroke="var(--decorative-gold)"
            strokeWidth="0.8"
            filter={`url(#${glowId})`}
            style={{ opacity: 1 }}
          />
        </g>

        {/* Restrained surrounding celestial accents (1 signature four-point star + 2 sparkles) */}
        <path
          d="M 68 106 C 68.7 112 71.2 114.5 77.2 115.2 C 71.2 115.9 68.7 118.4 68 124.4 C 67.3 118.4 64.8 115.9 58.8 115.2 C 64.8 114.5 67.3 112 68 106 Z"
          fill="var(--decorative-gold)"
          filter={`url(#${glowId})`}
          className="motion-twinkle-a"
        />
        <circle
          cx="326"
          cy="142"
          r="1.7"
          fill="var(--decorative-gold)"
          className="motion-twinkle-b"
        />
        <circle
          cx="308"
          cy="296"
          r="1.5"
          fill="var(--decorative-rose)"
          className="motion-twinkle-c"
        />
      </svg>
    </div>
  );
}
