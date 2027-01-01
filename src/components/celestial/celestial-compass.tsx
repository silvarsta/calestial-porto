"use client";

import { useEffect, useId, useMemo, useRef } from "react";

export interface CompassExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
}

interface CelestialCompassProps {
  readonly experiences: readonly CompassExperienceItem[];
  readonly activeId: string | null;
  readonly hoveredId: string | null;
  readonly onSelectExperience: (id: string) => void;
  readonly className?: string;
}

const CX = 180;
const CY = 180;
const NEUTRAL_ANGLE = -24;
const OUTER_ORBIT_D = "M 18 180 A 162 56 0 1 1 342 180 A 162 56 0 1 1 18 180";

// Procedurally generated 72 measurement ticks (every 5deg; major every 30deg; cardinal every 90deg)
const MEASUREMENT_TICKS = Array.from({ length: 72 }, (_, idx) => {
  const deg = idx * 5;
  const rad = ((deg - 90) * Math.PI) / 180;
  const isCardinal = deg % 90 === 0;
  const isMajor = deg % 30 === 0;
  const rOuter = 115;
  const rInner = isCardinal ? 102 : isMajor ? 106 : 110;
  return {
    deg,
    isCardinal,
    isMajor,
    x1: CX + Math.cos(rad) * rInner,
    y1: CY + Math.sin(rad) * rInner,
    x2: CX + Math.cos(rad) * rOuter,
    y2: CY + Math.sin(rad) * rOuter,
  };
});

// Distributes any number of experiences evenly along a graceful bearing arc (0deg = North/Top, clockwise)
function bearingForIndex(index: number, total: number): number {
  if (total <= 1) return 24;
  if (total === 2) return index === 0 ? -36 : 48;
  const startDeg = total <= 5 ? -48 : -135;
  const spanDeg = total <= 5 ? 196 : 270;
  return startDeg + (index / (total - 1)) * spanDeg;
}

function pointOnCircle(deg: number, radius: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: CX + Math.cos(rad) * radius,
    y: CY + Math.sin(rad) * radius,
  };
}

function shortestDelta(from: number, to: number): number {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

export function CelestialCompass({
  experiences,
  activeId,
  hoveredId,
  onSelectExperience,
  className = "",
}: CelestialCompassProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<SVGPathElement>(null);
  const orbiterRef = useRef<SVGCircleElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const angleRef = useRef<number | null>(null);

  const haloGrad = useId();
  const brassRingGrad = useId();
  const brassInnerGrad = useId();
  const dialGrad = useId();
  const pivotGrad = useId();
  const orbitGrad = useId();
  const glowId = useId();

  const markers = useMemo(() => {
    return experiences.map((exp, idx) => {
      const deg = bearingForIndex(idx, experiences.length);
      const pos = pointOnCircle(deg, 100);
      return { exp, deg, x: pos.x, y: pos.y, index: idx };
    });
  }, [experiences]);

  const targetAngle = useMemo(() => {
    const activeMarker = activeId ? markers.find((m) => m.exp.id === activeId) : null;
    const hoveredMarker = hoveredId ? markers.find((m) => m.exp.id === hoveredId) : null;

    if (activeMarker && hoveredMarker && hoveredMarker.exp.id !== activeMarker.exp.id) {
      // Subtle mechanical preview nudge (26%) toward hovered row without snapping away from active selection
      return activeMarker.deg + shortestDelta(activeMarker.deg, hoveredMarker.deg) * 0.26;
    }
    if (activeMarker) return activeMarker.deg;
    if (hoveredMarker) return hoveredMarker.deg;
    return NEUTRAL_ANGLE;
  }, [activeId, hoveredId, markers]);

  // Update needle via DOM ref using shortest unwrapped angular path (avoids cascading React re-renders)
  useEffect(() => {
    const el = needleRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paused = document.documentElement.dataset.motion === "paused";
    const current = angleRef.current ?? targetAngle;
    const next = current + shortestDelta(current, targetAngle);
    angleRef.current = next;

    el.style.transition =
      reduced || paused ? "none" : "transform 820ms cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = `rotate(${next.toFixed(1)}deg)`;
  }, [targetAngle]);

  // Independent slow orbital marker traveling along the outer golden ellipse (54s cycle)
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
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
      if (!paused && orbitRef.current && orbiterRef.current) {
        elapsed += dt;
        const len = orbitRef.current.getTotalLength();
        if (len > 40) {
          const t = (elapsed % 54) / 54;
          const pt = orbitRef.current.getPointAtLength(t * len);
          orbiterRef.current.setAttribute("cx", pt.x.toFixed(1));
          orbiterRef.current.setAttribute("cy", pt.y.toFixed(1));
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

  const activeMarker = markers.find((m) => m.exp.id === activeId) ?? null;

  return (
    <div ref={wrapRef} className={`relative select-none ${className}`.trim()}>
      <svg
        role="img"
        aria-label={
          activeMarker
            ? `Celestial navigation compass pointing to ${activeMarker.exp.role} (${activeMarker.exp.period})`
            : "Celestial navigation compass in neutral orientation"
        }
        viewBox="0 0 360 360"
        fill="none"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <radialGradient id={haloGrad} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--atmo-rose)" stopOpacity="0.62" />
            <stop offset="56%" stopColor="var(--atmo-lavender)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--atmo-lavender)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={brassRingGrad} x1="14%" y1="10%" x2="86%" y2="90%">
            <stop offset="0%" stopColor="var(--cmp-brass-rim)" />
            <stop offset="28%" stopColor="var(--cmp-brass-light)" />
            <stop offset="62%" stopColor="var(--cmp-brass-mid)" />
            <stop offset="100%" stopColor="var(--cmp-brass-dark)" />
          </linearGradient>

          <linearGradient id={brassInnerGrad} x1="86%" y1="10%" x2="14%" y2="90%">
            <stop offset="0%" stopColor="var(--cmp-brass-dark)" />
            <stop offset="48%" stopColor="var(--cmp-brass-mid)" />
            <stop offset="100%" stopColor="var(--cmp-brass-rim)" />
          </linearGradient>

          <radialGradient id={dialGrad} cx="46%" cy="42%" r="62%">
            <stop offset="0%" stopColor="var(--cmp-dial-center)" />
            <stop offset="66%" stopColor="var(--cmp-dial-mid)" />
            <stop offset="100%" stopColor="var(--cmp-dial-edge)" />
          </radialGradient>

          <radialGradient id={pivotGrad} cx="34%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="42%" stopColor="var(--cmp-needle-rose-a)" />
            <stop offset="86%" stopColor="var(--cmp-needle-rose-b)" />
            <stop offset="100%" stopColor="var(--cmp-brass-dark)" />
          </radialGradient>

          <linearGradient id={orbitGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.12" />
            <stop offset="35%" stopColor="var(--decorative-gold)" stopOpacity="0.68" />
            <stop offset="68%" stopColor="var(--decorative-rose)" stopOpacity="0.46" />
            <stop offset="100%" stopColor="var(--decorative-gold)" stopOpacity="0.12" />
          </linearGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft atmospheric glow & grounded contact shadow */}
        <circle
          cx={CX}
          cy={CY}
          r="158"
          fill={`url(#${haloGrad})`}
          className="motion-glow-breathe"
        />
        <ellipse cx={CX} cy="324" rx="108" ry="13" fill="var(--cmp-shadow)" />

        {/* Single Celestial Outer Orbit with independent traveling marker */}
        <g transform={`rotate(-26 ${CX} ${CY})`}>
          <path
            ref={orbitRef}
            d={OUTER_ORBIT_D}
            stroke={`url(#${orbitGrad})`}
            strokeWidth="0.95"
            strokeDasharray="240 42 180 42"
          />
          <circle
            ref={orbiterRef}
            cx="342"
            cy="180"
            r="3.1"
            fill="var(--cmp-brass-rim)"
            stroke="var(--decorative-gold)"
            strokeWidth="0.7"
            filter={`url(#${glowId})`}
          />
        </g>

        {/* Top brass suspension pendant crown */}
        <g>
          <circle
            cx={CX}
            cy="35"
            r="10"
            stroke={`url(#${brassRingGrad})`}
            strokeWidth="3.2"
            fill="none"
          />
          <rect
            x={CX - 8}
            y="43"
            width="16"
            height="10"
            rx="3"
            fill={`url(#${brassRingGrad})`}
            stroke="var(--cmp-brass-dark)"
            strokeWidth="0.6"
          />
        </g>

        {/* Outer Beveled Metallic Brass Frame */}
        <circle
          cx={CX}
          cy={CY}
          r="130"
          fill={`url(#${brassRingGrad})`}
          stroke="var(--cmp-brass-dark)"
          strokeWidth="0.8"
        />
        <circle
          cx={CX}
          cy={CY}
          r="125"
          stroke="var(--cmp-brass-rim)"
          strokeWidth="0.8"
          strokeOpacity="0.65"
        />
        <circle cx={CX} cy={CY} r="121" fill={`url(#${brassInnerGrad})`} />

        {/* Inner Celestial Dial */}
        <circle
          cx={CX}
          cy={CY}
          r="116"
          fill={`url(#${dialGrad})`}
          stroke="var(--cmp-brass-dark)"
          strokeWidth="0.8"
        />

        {/* Delicate engraved astronomical latitude/longitude arcs & star chart on dial */}
        <g stroke="var(--cmp-engraving)" strokeWidth="0.7" fill="none">
          <circle cx={CX} cy={CY} r="86" />
          <circle cx={CX} cy={CY} r="58" strokeDasharray="2 5" />
          <ellipse cx={CX} cy={CY} rx="86" ry="34" transform={`rotate(-18 ${CX} ${CY})`} />
          <ellipse cx={CX} cy={CY} rx="86" ry="34" transform={`rotate(72 ${CX} ${CY})`} />
          {/* Faint constellation trace */}
          <polyline points="116,144 138,128 164,136 184,118" strokeOpacity="0.65" />
          <polyline points="204,224 228,214 244,192" strokeOpacity="0.65" />
        </g>
        <g fill="var(--cmp-tick-minor)">
          <circle cx="116" cy="144" r="1.2" />
          <circle cx="138" cy="128" r="1.4" />
          <circle cx="164" cy="136" r="1.1" />
          <circle cx="184" cy="118" r="1.5" />
          <circle cx="204" cy="224" r="1.2" />
          <circle cx="228" cy="214" r="1.4" />
          <circle cx="244" cy="192" r="1.1" />
        </g>

        {/* Slowly rotating inner dotted astronomical ornament ring (independent ambient motion) */}
        <g className="motion-orbit-cw">
          <circle
            cx={CX}
            cy={CY}
            r="92"
            stroke="var(--decorative-gold)"
            strokeWidth="0.7"
            strokeOpacity="0.4"
            strokeDasharray="1.5 9"
          />
        </g>

        {/* Fixed Procedural 72-Tick Measurement Ring & Crisp Cardinal Engravings */}
        <g>
          {MEASUREMENT_TICKS.map((t) => (
            <line
              key={t.deg}
              x1={t.x1.toFixed(1)}
              y1={t.y1.toFixed(1)}
              x2={t.x2.toFixed(1)}
              y2={t.y2.toFixed(1)}
              stroke={t.isCardinal || t.isMajor ? "var(--cmp-tick-major)" : "var(--cmp-tick-minor)"}
              strokeWidth={t.isCardinal ? "1.45" : t.isMajor ? "1.05" : "0.65"}
              className={!t.isMajor ? "hidden sm:block" : undefined}
            />
          ))}

          {/* Cardinal letters cleanly engraved inside cardinal ticks */}
          <g
            fill="var(--cmp-tick-major)"
            fontSize="9.5"
            fontFamily="var(--font-serif)"
            textAnchor="middle"
            dominantBaseline="central"
            letterSpacing="0.08em"
          >
            <text x={CX} y={CY - 92}>
              N
            </text>
            <text x={CX + 92} y={CY}>
              E
            </text>
            <text x={CX} y={CY + 92}>
              S
            </text>
            <text x={CX - 92} y={CY}>
              W
            </text>
          </g>
        </g>

        {/* Dimensional Engraved Eight-Point Compass Rose */}
        <g>
          {/* 4 Diagonal Secondary Points (light & shadow facets) */}
          {[45, 135, 225, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} ${CX} ${CY})`}>
              <polygon
                points={`${CX},${CY - 52} ${CX},${CY} ${CX + 9},${CY - 9}`}
                fill="var(--cmp-rose-light)"
                opacity="0.72"
              />
              <polygon
                points={`${CX},${CY - 52} ${CX},${CY} ${CX - 9},${CY - 9}`}
                fill="var(--cmp-rose-shadow)"
                opacity="0.65"
              />
            </g>
          ))}

          {/* 4 Primary Cardinal Points (longer, sharp light & shadow facets) */}
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg} ${CX} ${CY})`}>
              <polygon
                points={`${CX},${CY - 74} ${CX},${CY} ${CX + 11},${CY - 11}`}
                fill="var(--cmp-rose-light)"
                opacity="0.88"
              />
              <polygon
                points={`${CX},${CY - 74} ${CX},${CY} ${CX - 11},${CY - 11}`}
                fill="var(--cmp-rose-shadow)"
                opacity="0.78"
              />
            </g>
          ))}

          <circle
            cx={CX}
            cy={CY}
            r="18"
            stroke="var(--cmp-brass-mid)"
            strokeWidth="0.9"
            fill="var(--cmp-dial-center)"
            fillOpacity="0.65"
          />
        </g>

        {/* Dynamic Experience Bearing Markers synchronized with accordion */}
        {markers.map((marker) => {
          const isActive = marker.exp.id === activeId;
          const isHovered = marker.exp.id === hoveredId;

          return (
            <g
              key={marker.exp.id}
              transform={`translate(${marker.x.toFixed(1)} ${marker.y.toFixed(1)})`}
              role="button"
              tabIndex={0}
              aria-label={`Select ${marker.exp.role} at ${marker.exp.organization}`}
              onClick={() => onSelectExperience(marker.exp.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectExperience(marker.exp.id);
                }
              }}
              className="cursor-pointer outline-none"
            >
              {/* Comfortable invisible click target */}
              <circle cx="0" cy="0" r="13" fill="transparent" />

              {isActive || isHovered ? (
                <circle
                  cx="0"
                  cy="0"
                  r={isActive ? "9.5" : "7.5"}
                  fill="var(--primary)"
                  fillOpacity={isActive ? "0.2" : "0.14"}
                  stroke="var(--primary)"
                  strokeWidth="0.85"
                />
              ) : null}

              {isActive ? (
                <path
                  d="M 0 -6.2 C 0.6 -2 2 -0.6 6.2 0 C 2 0.6 0.6 2 0 6.2 C -0.6 2 -2 0.6 -6.2 0 C -2 -0.6 -0.6 -2 0 -6.2 Z"
                  fill="var(--primary)"
                  filter={`url(#${glowId})`}
                />
              ) : (
                <circle
                  cx="0"
                  cy="0"
                  r={isHovered ? "3.8" : "3"}
                  fill={isHovered ? "var(--primary)" : "var(--cmp-brass-light)"}
                  stroke="var(--cmp-brass-dark)"
                  strokeWidth="0.7"
                />
              )}
            </g>
          );
        })}

        {/* Independent Faceted Rose-Quartz & Champagne Compass Needle */}
        <g
          ref={needleRef}
          style={{
            transformOrigin: `${CX}px ${CY}px`,
            transform: `rotate(${targetAngle.toFixed(1)}deg)`,
          }}
        >
          {/* Primary Rose-Quartz Crystal Pointer Tip (light + deep faceted halves) */}
          <polygon
            points={`${CX},${CY - 86} ${CX + 7.5},${CY} ${CX},${CY - 4}`}
            fill="var(--cmp-needle-rose-a)"
            stroke="var(--cmp-brass-rim)"
            strokeWidth="0.55"
          />
          <polygon
            points={`${CX},${CY - 86} ${CX - 7.5},${CY} ${CX},${CY - 4}`}
            fill="var(--cmp-needle-rose-b)"
            stroke="var(--cmp-brass-dark)"
            strokeWidth="0.45"
          />

          {/* Secondary Champagne / Lavender Counterweight Tail */}
          <polygon
            points={`${CX},${CY + 64} ${CX + 5.5},${CY} ${CX},${CY + 4}`}
            fill="var(--cmp-needle-tail-a)"
          />
          <polygon
            points={`${CX},${CY + 64} ${CX - 5.5},${CY} ${CX},${CY + 4}`}
            fill="var(--cmp-needle-tail-b)"
          />
          <circle
            cx={CX}
            cy={CY + 52}
            r="4.2"
            fill="var(--cmp-dial-center)"
            stroke="var(--cmp-brass-mid)"
            strokeWidth="1.2"
          />
        </g>

        {/* Central Dimensional Rose-Quartz Cabochon Pivot */}
        <g>
          <circle
            cx={CX}
            cy={CY}
            r="10.5"
            fill={`url(#${brassRingGrad})`}
            stroke="var(--cmp-brass-dark)"
            strokeWidth="0.7"
          />
          <circle
            cx={CX}
            cy={CY}
            r="7.4"
            fill={`url(#${pivotGrad})`}
            className="motion-glow-breathe"
          />
          <ellipse
            cx={CX - 2.2}
            cy={CY - 2.5}
            rx="2.3"
            ry="1.3"
            transform={`rotate(-28 ${CX - 2.2} ${CY - 2.5})`}
            fill="#ffffff"
            opacity="0.72"
          />
        </g>

        {/* Two restrained surrounding stars */}
        <path
          d="M 52 72 C 52.6 77.2 54.8 79.4 60 80 C 54.8 80.6 52.6 82.8 52 88 C 51.4 82.8 49.2 80.6 44 80 C 49.2 79.4 51.4 77.2 52 72 Z"
          fill="var(--decorative-gold)"
          filter={`url(#${glowId})`}
          className="motion-twinkle-a"
        />
        <circle
          cx="316"
          cy="288"
          r="1.7"
          fill="var(--decorative-rose)"
          className="motion-twinkle-b"
        />
      </svg>
    </div>
  );
}
