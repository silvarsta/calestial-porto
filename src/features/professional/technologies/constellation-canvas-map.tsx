"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { SkillItem } from "@/features/projects/model";
import { type TechnologyRelationship, type VerifiedWorkLink } from "./constellation-data";
import {
  buildEdgePath,
  CATEGORY_POSITIONS,
  getProjectOrbitPositions,
  NODE_SVG_RADIUS,
  type NodeTier,
} from "./constellation-layout";
import { ConstellationOrnaments } from "./constellation-ornaments";
import { TechIcon } from "./tech-icons";

interface ConstellationCanvasMapProps {
  readonly mode: "technology" | "project";
  readonly categoryId: string;
  readonly skills: readonly SkillItem[];
  readonly relationships: readonly TechnologyRelationship[];
  readonly selectedTechId: string | null;
  readonly onSelectTech: (id: string) => void;
  readonly appliedWork: readonly VerifiedWorkLink[];
  readonly activeProject: VerifiedWorkLink | null;
  readonly skillIndex: ReadonlyMap<
    string,
    { readonly skill: SkillItem; readonly categoryId: string; readonly categoryTitle: string }
  >;
}

const VB_W = 640;
const VB_H = 420;

interface RenderNode {
  readonly id: string;
  readonly name: string;
  readonly categoryLabel?: string;
  readonly x: number; // 0..100 canonical percentage
  readonly y: number; // 0..100 canonical percentage
  readonly tier: NodeTier;
}

function tierStyle(tier: NodeTier): {
  readonly orbClass: string;
  readonly iconSize: number;
  readonly labelOffsetPx: number;
} {
  switch (tier) {
    case "primary":
      return {
        orbClass: "h-[60px] w-[60px] sm:h-[78px] sm:w-[78px]",
        iconSize: 34,
        labelOffsetPx: 46,
      };
    case "secondary":
      return {
        orbClass: "h-[50px] w-[50px] sm:h-[66px] sm:w-[66px]",
        iconSize: 28,
        labelOffsetPx: 40,
      };
    case "supporting":
      return {
        orbClass: "h-[46px] w-[46px] sm:h-[56px] sm:w-[56px]",
        iconSize: 24,
        labelOffsetPx: 35,
      };
  }
}

export function ConstellationCanvasMap({
  mode,
  categoryId,
  skills,
  relationships,
  selectedTechId,
  onSelectTech,
  appliedWork,
  activeProject,
  skillIndex,
}: ConstellationCanvasMapProps) {
  const [hoveredTechId, setHoveredTechId] = useState<string | null>(null);
  const [hoveredEdgeId, setHoveredEdgeId] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const edgePathRefs = useRef<Map<string, SVGPathElement>>(new Map());
  const edgePulseRefs = useRef<Map<string, SVGCircleElement>>(new Map());
  const glowId = useId();

  // Single canonical coordinate source for both SVG paths and HTML orb anchors
  const nodes: readonly RenderNode[] = useMemo(() => {
    if (mode === "project" && activeProject) {
      const orbit = getProjectOrbitPositions(activeProject.verifiedSkillIds);
      return orbit.map((item) => {
        const meta = skillIndex.get(item.skillId);
        return {
          id: item.skillId,
          name: meta?.skill.name ?? item.skillId,
          categoryLabel: meta?.categoryTitle,
          x: item.x,
          y: item.y,
          tier: "secondary",
        };
      });
    }

    const posMap = CATEGORY_POSITIONS[categoryId] ?? {};
    return skills.map((skill, idx) => {
      const pos = posMap[skill.id] ?? {
        x: 22 + (idx % 3) * 28,
        y: 28 + Math.floor(idx / 3) * 42,
        tier: "secondary" as NodeTier,
      };
      return {
        id: skill.id,
        name: skill.name,
        x: pos.x,
        y: pos.y,
        tier: pos.tier,
      };
    });
  }, [mode, activeProject, skillIndex, categoryId, skills]);

  const nodeById = useMemo(() => {
    const map = new Map<string, RenderNode>();
    for (const n of nodes) map.set(n.id, n);
    return map;
  }, [nodes]);

  const activeFocusId = hoveredTechId ?? selectedTechId;

  const connectedToFocus = useMemo(() => {
    const set = new Set<string>();
    if (!activeFocusId || mode !== "technology") return set;
    for (const rel of relationships) {
      if (rel.source === activeFocusId) set.add(rel.target);
      if (rel.target === activeFocusId) set.add(rel.source);
    }
    return set;
  }, [activeFocusId, mode, relationships]);

  // Precomputed edge geometries from the exact canonical node centers
  const technologyEdges = useMemo(() => {
    if (mode !== "technology") return [];
    return relationships
      .map((rel, idx) => {
        const src = nodeById.get(rel.source);
        const dst = nodeById.get(rel.target);
        if (!src || !dst) return null;
        const geom = buildEdgePath(
          (src.x / 100) * VB_W,
          (src.y / 100) * VB_H,
          NODE_SVG_RADIUS[src.tier],
          (dst.x / 100) * VB_W,
          (dst.y / 100) * VB_H,
          NODE_SVG_RADIUS[dst.tier],
          idx % 2 === 0 ? 1 : -1
        );
        if (!geom) return null;
        return { rel, geom, idx };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [mode, relationships, nodeById]);

  const projectEdges = useMemo(() => {
    if (mode !== "project" || !activeProject) return [];
    return nodes
      .map((node, idx) => {
        const geom = buildEdgePath(
          VB_W * 0.5,
          VB_H * 0.48,
          42,
          (node.x / 100) * VB_W,
          (node.y / 100) * VB_H,
          NODE_SVG_RADIUS[node.tier],
          idx % 2 === 0 ? 1 : -1
        );
        if (!geom) return null;
        return { key: `proj-${node.id}`, geom, idx };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [mode, activeProject, nodes]);

  // Viewport-aware rAF loop ONLY for traveling light particles along exact rendered SVG paths
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(stage);

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const paused =
        document.hidden || !inView || document.documentElement.dataset.motion === "paused";
      if (!paused) {
        const t = (now - start) / 1000;
        let index = 0;
        edgePulseRefs.current.forEach((pulseEl, key) => {
          const pathEl = edgePathRefs.current.get(key);
          if (!pathEl) return;
          const len = pathEl.getTotalLength();
          if (len <= 10) return;

          const progress = (t * 0.34 + index * 0.29) % 1;
          const pt = pathEl.getPointAtLength(progress * len);
          const fade =
            progress < 0.14 ? progress / 0.14 : progress > 0.86 ? (1 - progress) / 0.14 : 1;

          pulseEl.setAttribute("cx", pt.x.toFixed(1));
          pulseEl.setAttribute("cy", pt.y.toFixed(1));
          pulseEl.style.opacity = (0.9 * fade).toFixed(2);
          index += 1;
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [mode, categoryId, activeFocusId, activeProject]);

  const hoveredEdge = relationships.find((r) => r.id === hoveredEdgeId) ?? null;

  return (
    <div className="flex flex-col gap-3">
      {/* Unified 640x420 coordinate stage shared identically by SVG paths and HTML orb anchors */}
      <div ref={stageRef} className="relative aspect-[640/420] w-full select-none">
        <div
          aria-hidden="true"
          className="motion-glow-breathe pointer-events-none absolute -inset-6 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 52% 48%, var(--aurora-primary) 0%, var(--aurora-secondary) 36%, transparent 74%)",
            opacity: 0.44,
          }}
        />

        {/* SVG Layer: Ornaments, Base Connections, Active Highlights, Traveling Lights */}
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <ConstellationOrnaments mode={mode} categoryId={categoryId} />

          {/* Technology View: Layer 1 Base + Layer 2 Active Highlight + Layer 3 Traveling Light */}
          {technologyEdges.map(({ rel, geom }) => {
            const isHighlighted =
              hoveredEdgeId === rel.id ||
              activeFocusId === rel.source ||
              activeFocusId === rel.target;
            const isFoundation = rel.type === "foundation";

            return (
              <g key={rel.id}>
                {/* Base connection path (always complete & intact) */}
                <path
                  ref={(el) => {
                    if (el) edgePathRefs.current.set(rel.id, el);
                    else edgePathRefs.current.delete(rel.id);
                  }}
                  d={geom.d}
                  stroke={
                    isHighlighted
                      ? "var(--primary)"
                      : isFoundation
                        ? "var(--decorative-lavender)"
                        : "var(--decorative-rose)"
                  }
                  strokeWidth={isHighlighted ? 1.6 : isFoundation ? 1.2 : 1.05}
                  strokeLinecap="round"
                  strokeDasharray={isFoundation ? undefined : "4 5"}
                  strokeOpacity={isHighlighted ? 0.94 : isFoundation ? 0.44 : 0.36}
                  className="transition-[stroke,stroke-opacity,stroke-width] duration-300"
                />

                {/* Hit target for edge hover explanation */}
                <path
                  d={geom.d}
                  stroke="transparent"
                  strokeWidth="14"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredEdgeId(rel.id)}
                  onMouseLeave={() => setHoveredEdgeId(null)}
                />

                {/* Traveling light particle on active paths only */}
                {isHighlighted ? (
                  <circle
                    ref={(el) => {
                      if (el) edgePulseRefs.current.set(rel.id, el);
                      else edgePulseRefs.current.delete(rel.id);
                    }}
                    cx={geom.midX}
                    cy={geom.midY}
                    r="2.2"
                    fill="var(--decorative-gold)"
                    filter={`url(#${glowId})`}
                    style={{ opacity: 0 }}
                  />
                ) : null}
              </g>
            );
          })}

          {/* Project View: Hub-and-Spoke Verified Champagne Gold Paths */}
          {projectEdges.map(({ key, geom }) => (
            <g key={key}>
              <path
                ref={(el) => {
                  if (el) edgePathRefs.current.set(key, el);
                  else edgePathRefs.current.delete(key);
                }}
                d={geom.d}
                stroke="var(--decorative-gold)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.78"
              />
              <circle
                ref={(el) => {
                  if (el) edgePulseRefs.current.set(key, el);
                  else edgePulseRefs.current.delete(key);
                }}
                cx={geom.midX}
                cy={geom.midY}
                r="2.2"
                fill="var(--decorative-gold)"
                filter={`url(#${glowId})`}
                style={{ opacity: 0 }}
              />
            </g>
          ))}
        </svg>

        {/* Central Hub Anchor in Project View */}
        {mode === "project" && activeProject ? (
          <div
            className="pointer-events-none absolute z-10 h-0 w-0"
            style={{ left: "50%", top: "48%" }}
          >
            <div className="flex h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--decorative-gold)]/75 bg-[var(--surface-elevated)]/94 px-2 text-center shadow-[var(--shadow-floating)] sm:h-[92px] sm:w-[92px]">
              <span className="font-mono text-[9px] tracking-widest uppercase text-[var(--decorative-gold)]">
                {activeProject.kind === "research" ? "Research" : "Project"}
              </span>
              <span className="mt-0.5 font-serif text-sm leading-tight text-[var(--foreground)] sm:text-base">
                {activeProject.title}
              </span>
            </div>
          </div>
        ) : null}

        {/* HTML Technology Nodes: Separated 0x0 Anchor -> Centered Orb -> Independent Label */}
        {nodes.map((node) => {
          const isSelected = mode === "technology" && selectedTechId === node.id;
          const isHovered = hoveredTechId === node.id;
          const isConnected = connectedToFocus.has(node.id);
          const isDimmed =
            mode === "technology" &&
            Boolean(activeFocusId) &&
            !isSelected &&
            !isHovered &&
            !isConnected;
          const style = tierStyle(node.tier);

          return (
            <div
              key={`${mode}-${categoryId}-${node.id}`}
              className="absolute z-20 h-0 w-0"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              {/* Orb centered strictly on the 0x0 canonical coordinate (never shifted by label height) */}
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={`${node.name}${node.categoryLabel ? `, ${node.categoryLabel}` : ""}`}
                onMouseEnter={() => setHoveredTechId(node.id)}
                onMouseLeave={() => setHoveredTechId(null)}
                onFocus={() => setHoveredTechId(node.id)}
                onBlur={() => setHoveredTechId(null)}
                onClick={() => onSelectTech(node.id)}
                className={`group relative flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-xs transition-[border-color,box-shadow,background-color,opacity] duration-250 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)] ${style.orbClass} ${
                  isSelected
                    ? "border-[var(--primary)] bg-[var(--surface-elevated)] shadow-[0_0_24px_var(--decorative-node-glow)]"
                    : isHovered || isConnected
                      ? "border-[var(--decorative-gold)] bg-[var(--surface-elevated)] shadow-[var(--shadow-subtle)]"
                      : isDimmed
                        ? "border-[var(--border-strong)]/60 bg-[var(--surface-elevated)]/88 opacity-78 hover:border-[var(--primary)] hover:opacity-100"
                        : "border-[var(--border-strong)]/70 bg-[var(--surface-elevated)]/90 hover:border-[var(--primary)]"
                }`}
              >
                {/* Primary / Active outer orbital accent ring */}
                {node.tier === "primary" || isSelected ? (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-1.5 rounded-full border border-dashed transition-opacity duration-300 ${
                      isSelected
                        ? "border-[var(--primary)] opacity-80"
                        : "border-[var(--decorative-line)] opacity-40"
                    }`}
                  />
                ) : null}

                {/* Internal logo scale & micro-motion layer (never alters anchor coordinates) */}
                <span className="inline-flex items-center justify-center transition-transform duration-250 group-hover:scale-106">
                  <TechIcon id={node.id} size={style.iconSize} />
                </span>
              </button>

              {/* Independent label positioned cleanly below orb without shifting orb center */}
              <span
                className={`pointer-events-none absolute left-0 w-max max-w-[118px] -translate-x-1/2 text-center text-[11px] leading-tight font-medium tracking-tight transition-colors sm:text-xs [text-shadow:0_1px_10px_var(--background),0_0_4px_var(--background)] ${
                  isSelected || isHovered
                    ? "text-[var(--primary)]"
                    : isConnected
                      ? "text-[var(--foreground)]"
                      : "text-[var(--foreground)]/85"
                }`}
                style={{ top: `${style.labelOffsetPx}px` }}
              >
                {node.name}
              </span>
            </div>
          );
        })}

        {/* Floating edge explanation tooltip on desktop edge hover */}
        {hoveredEdge ? (
          <div
            role="status"
            className="pointer-events-none absolute bottom-1 left-1/2 z-30 w-max max-w-[92%] -translate-x-1/2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)]/96 px-4 py-1.5 text-center shadow-[var(--shadow-floating)]"
          >
            <span className="type-caption text-[var(--foreground)]">
              <strong className="font-semibold text-[var(--primary)]">
                {skillIndex.get(hoveredEdge.source)?.skill.name ?? hoveredEdge.source} &harr;{" "}
                {skillIndex.get(hoveredEdge.target)?.skill.name ?? hoveredEdge.target}
              </strong>
              {" — "}
              {hoveredEdge.description}
            </span>
          </div>
        ) : null}
      </div>

      {/* Compact single-line Legend & Verified Applied In / View Project link */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)]/75 pt-3 text-xs text-[var(--muted-foreground)]">
        {mode === "technology" ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-px w-5 bg-[var(--decorative-lavender)]"
              />
              <span>Solid line &mdash; Foundation</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-px w-5 border-t border-dashed border-[var(--decorative-rose)]"
              />
              <span>Dashed line &mdash; Integration &amp; Ecosystem</span>
            </span>
          </div>
        ) : (
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-px w-5 bg-[var(--decorative-gold)]"
            />
            <span>Gold line &mdash; Verified in this project</span>
          </span>
        )}

        {mode === "technology" ? (
          appliedWork.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--secondary)]">
                Applied in:
              </span>
              {appliedWork.map((work) => (
                <Link
                  key={work.id}
                  href={work.href}
                  className="text-xs font-medium text-[var(--foreground)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                >
                  {work.title} &#8599;
                </Link>
              ))}
            </div>
          ) : null
        ) : activeProject ? (
          <Link
            href={activeProject.href}
            className="text-xs font-medium text-[var(--primary)] underline decoration-[var(--decorative-gold)] underline-offset-4 transition-colors hover:text-[var(--foreground)]"
          >
            {activeProject.kind === "research" ? "View Research" : `View ${activeProject.title}`}{" "}
            &#8599;
          </Link>
        ) : null}
      </div>
    </div>
  );
}
