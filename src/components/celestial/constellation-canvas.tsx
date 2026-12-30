"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CrystalShard } from "./crystal-shard";
import {
  buildConstellationLayout,
  type ConstellationLayout,
  type ProjectNodeBounds,
  type SectionBounds,
} from "./constellation-geometry";
import { StarGlyph } from "./constellation-star";

const SECTION_IDS = [
  "top",
  "about",
  "projects",
  "skills",
  "journey",
  "education",
  "research",
  "certifications",
  "contact",
] as const;

const FALLBACK_LAYOUT = buildConstellationLayout(1440, 5600, {}, []);

function measureRoot(root: HTMLElement): ConstellationLayout | null {
  const rect = root.getBoundingClientRect();
  if (rect.width < 100 || rect.height < 200) return null;

  const sections: Record<string, SectionBounds> = {};
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    sections[id] = {
      id,
      top: r.top - rect.top,
      bottom: r.bottom - rect.top,
      height: r.height,
    };
  }

  const projectNodes: ProjectNodeBounds[] = [];
  root.querySelectorAll<HTMLElement>("[data-project-node]").forEach((el) => {
    const id = el.dataset.projectNode;
    if (!id) return;
    const r = el.getBoundingClientRect();
    projectNodes.push({
      id,
      x: r.left - rect.left + 8,
      y: r.top - rect.top + 4,
    });
  });

  return buildConstellationLayout(rect.width, rect.height, sections, projectNodes);
}

export function ConstellationCanvas() {
  const [layout, setLayout] = useState<ConstellationLayout>(FALLBACK_LAYOUT);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [shootingKey, setShootingKey] = useState<number>(0);

  const svgRef = useRef<SVGSVGElement>(null);
  const mainPathRef = useRef<SVGPathElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const travelerRef = useRef<SVGCircleElement>(null);
  const travelerTailRef = useRef<SVGLineElement>(null);
  const dustPoolRef = useRef<(SVGCircleElement | null)[]>([]);

  const gradId = useId();
  const glowId = useId();
  const shootGradId = useId();

  // 1. Dynamic anchor measurement via ResizeObserver (adapts to CMS height, expands, viewport resize)
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-constellation-root]");
    if (!root) return;

    let rafId = 0;
    const update = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const next = measureRoot(root);
        if (next) setLayout(next);
      });
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(root);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  // 2. Scroll progression illumination (direct DOM update, zero React rerender)
  useEffect(() => {
    const progressEl = progressPathRef.current;
    if (!progressEl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      progressEl.style.strokeDashoffset = "0";
      return;
    }

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(
        1,
        Math.max(
          0.12,
          (window.scrollY + window.innerHeight * 0.35) / (maxScroll + window.innerHeight * 0.35)
        )
      );
      progressEl.style.strokeDashoffset = String(1 - ratio);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [layout.mainPath]);

  // 3. Traveling star along real SVG path geometry (pauses when hidden or reduced-motion)
  useEffect(() => {
    const pathEl = mainPathRef.current;
    const dotEl = travelerRef.current;
    const tailEl = travelerTailRef.current;
    if (!pathEl || !dotEl || !tailEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dotEl.style.opacity = "0";
      tailEl.style.opacity = "0";
      return;
    }

    const totalLength = pathEl.getTotalLength();
    if (totalLength < 100) return;

    let rafId = 0;
    let startTime = performance.now();
    const cycleMs = 15000;
    const travelMs = 8800;

    const tick = (now: number) => {
      if (!document.hidden) {
        const elapsed = (now - startTime) % cycleMs;
        if (elapsed <= travelMs) {
          const t = elapsed / travelMs;
          const dist = t * totalLength;
          const pt = pathEl.getPointAtLength(dist);
          const prev = pathEl.getPointAtLength(Math.max(0, dist - 28));
          const fade = t < 0.08 ? t / 0.08 : t > 0.88 ? (1 - t) / 0.12 : 1;

          dotEl.setAttribute("cx", pt.x.toFixed(1));
          dotEl.setAttribute("cy", pt.y.toFixed(1));
          dotEl.style.opacity = (0.95 * fade).toFixed(2);

          tailEl.setAttribute("x1", prev.x.toFixed(1));
          tailEl.setAttribute("y1", prev.y.toFixed(1));
          tailEl.setAttribute("x2", pt.x.toFixed(1));
          tailEl.setAttribute("y2", pt.y.toFixed(1));
          tailEl.style.opacity = (0.65 * fade).toFixed(2);
        } else {
          dotEl.style.opacity = "0";
          tailEl.style.opacity = "0";
        }
      } else {
        startTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [layout.mainPath]);

  // 4. Occasional shooting star every ~16s (max 1 active, paused when hidden or reduced-motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setShootingKey((k) => k + 1);
    }, 16000);
    return () => window.clearInterval(timer);
  }, []);

  // 5. Cursor proximity + restrained whitespace stardust + contextual project hover/focus
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-constellation-root]");
    const svg = svgRef.current;
    if (!root || !svg) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onProjectEnter = (event: Event) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-project-node]"
      );
      setActiveProject(target?.dataset.projectNode ?? null);
    };
    const onProjectLeave = () => setActiveProject(null);

    root.addEventListener("pointerover", onProjectEnter);
    root.addEventListener("focusin", onProjectEnter);
    root.addEventListener("pointerleave", onProjectLeave);

    if (!canHover || reduced) {
      return () => {
        root.removeEventListener("pointerover", onProjectEnter);
        root.removeEventListener("focusin", onProjectEnter);
        root.removeEventListener("pointerleave", onProjectLeave);
      };
    }

    let rafId = 0;
    let dustIdx = 0;
    let lastDustAt = 0;
    const radius = 155;

    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;

      // Subtle stardust only in open decorative whitespace (never over controls/text)
      const target = event.target as HTMLElement | null;
      const overInteractiveOrText = Boolean(
        target?.closest("a, button, input, textarea, p, h1, h2, h3, h4, li, summary, img")
      );
      const now = performance.now();
      if (!overInteractiveOrText && now - lastDustAt > 110) {
        lastDustAt = now;
        const poolEl = dustPoolRef.current[dustIdx % 8];
        dustIdx += 1;
        if (poolEl) {
          poolEl.setAttribute("cx", px.toFixed(1));
          poolEl.setAttribute("cy", py.toFixed(1));
          poolEl.style.transition = "none";
          poolEl.style.opacity = "0.75";
          requestAnimationFrame(() => {
            poolEl.style.transition = "opacity 650ms ease-out";
            poolEl.style.opacity = "0";
          });
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const nodes = svg.querySelectorAll<SVGGElement>("[data-star-id]");
        nodes.forEach((node) => {
          const sx = Number(node.dataset.starX);
          const sy = Number(node.dataset.starY);
          const dx = px - sx;
          const dy = py - sy;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const strength = 1 - dist / radius;
            const isAnchor = node.dataset.starAnchor === "1";
            const shift = isAnchor ? 0 : strength * 4.5;
            const ox = dist > 0.1 ? (dx / dist) * shift : 0;
            const oy = dist > 0.1 ? (dy / dist) * shift : 0;
            const scale = 1 + strength * 0.28;
            node.style.transform = `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px) scale(${scale.toFixed(2)})`;
            node.style.opacity = "1";
          } else if (node.style.transform) {
            node.style.transform = "";
            node.style.opacity = "";
          }
        });
      });
    };

    root.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      root.removeEventListener("pointerover", onProjectEnter);
      root.removeEventListener("focusin", onProjectEnter);
      root.removeEventListener("pointerleave", onProjectLeave);
      root.removeEventListener("pointermove", onPointerMove);
    };
  }, [layout]);

  const shootY = Math.round(layout.height * (0.24 + ((shootingKey * 29) % 48) / 100));
  const shootX1 = Math.round(layout.width * 0.84);
  const shootX2 = Math.round(layout.width * 0.56);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[12] overflow-hidden select-none"
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        width={layout.width}
        height={layout.height}
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="0"
            y1="0"
            x2="0"
            y2={layout.height}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--decorative-line-strong)" />
            <stop offset="35%" stopColor="var(--decorative-line)" />
            <stop offset="68%" stopColor="var(--decorative-line-strong)" />
            <stop offset="100%" stopColor="var(--decorative-gold)" />
          </linearGradient>
          <linearGradient id={shootGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-node)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--decorative-node)" stopOpacity="0.95" />
          </linearGradient>
          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Branching formations, contours, neural mesh & project links */}
        {layout.branches.map((seg) => {
          const highlighted = Boolean(activeProject && seg.projectId === activeProject);
          return (
            <path
              key={seg.id}
              d={seg.d}
              stroke={
                highlighted
                  ? "var(--decorative-node)"
                  : seg.style === "contour"
                    ? "var(--decorative-line-soft)"
                    : "var(--decorative-line)"
              }
              strokeWidth={highlighted ? 1.7 : seg.style === "trail" ? 1.35 : 1}
              strokeDasharray={
                seg.style === "dashed"
                  ? "4 6"
                  : seg.style === "trail"
                    ? "2 5"
                    : seg.style === "contour"
                      ? "6 9"
                      : undefined
              }
              strokeOpacity={
                highlighted
                  ? 0.98
                  : seg.style === "fading"
                    ? 0.55
                    : seg.style === "contour"
                      ? 0.5
                      : 0.78
              }
              className="transition-[stroke,stroke-opacity,stroke-width] duration-300"
            />
          );
        })}

        {/* Always-visible base continuous main path (Hero -> Footer) */}
        <path
          ref={mainPathRef}
          d={layout.mainPath}
          stroke={`url(#${gradId})`}
          strokeWidth="1.25"
          strokeOpacity="0.62"
          strokeLinejoin="round"
        />

        {/* Scroll-illuminated progression overlay on the exact same continuous main path */}
        <path
          ref={progressPathRef}
          d={layout.mainPath}
          stroke="var(--decorative-line-strong)"
          strokeWidth="1.5"
          strokeOpacity="0.95"
          strokeLinejoin="round"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: 0,
            transition: "stroke-dashoffset 220ms ease-out",
          }}
        />

        {/* Star clusters, diamond nodes, signature 8pt stars & stardust */}
        {layout.stars.map((star) => (
          <StarGlyph key={star.id} star={star} glowFilterId={glowId} />
        ))}

        {/* Traveling star + short fading tail */}
        <line
          ref={travelerTailRef}
          x1="0"
          y1="0"
          x2="0"
          y2="0"
          stroke="var(--decorative-node)"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ opacity: 0 }}
        />
        <circle
          ref={travelerRef}
          cx="0"
          cy="0"
          r="3.2"
          fill="var(--decorative-node)"
          filter={`url(#${glowId})`}
          style={{ opacity: 0 }}
        />

        {/* Occasional shooting star streak */}
        {shootingKey > 0 ? (
          <line
            key={shootingKey}
            x1={shootX1}
            y1={shootY}
            x2={shootX2}
            y2={shootY + 120}
            stroke={`url(#${shootGradId})`}
            strokeWidth="1.75"
            strokeLinecap="round"
            pathLength={1}
            className="motion-shooting-star"
          />
        ) : null}

        {/* Pooled subtle whitespace cursor stardust */}
        {Array.from({ length: 8 }, (_, idx) => (
          <circle
            key={`cdust-${idx}`}
            ref={(el) => {
              dustPoolRef.current[idx] = el;
            }}
            cx="-20"
            cy="-20"
            r={idx % 2 === 0 ? 1.9 : 1.3}
            fill="var(--decorative-node)"
            style={{ opacity: 0 }}
          />
        ))}
      </svg>

      {/* Selective 2.5D crystal shard accents anchored along the constellation */}
      {layout.crystalAnchors.map((c, idx) => (
        <div
          key={`cryst-${idx}`}
          className="pointer-events-none absolute"
          style={{ left: `${c.x}px`, top: `${c.y}px`, width: `${c.size}px` }}
        >
          <CrystalShard floating className="w-full opacity-90" />
        </div>
      ))}
    </div>
  );
}
