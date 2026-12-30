"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProjectRecord, SkillCategoryRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FourPointStar } from "@/components/celestial/celestial-primitives";

interface TechnologiesSectionProps {
  readonly categories: readonly SkillCategoryRecord[];
  readonly projects: readonly ProjectRecord[];
}

interface NodeCoord {
  readonly x: number;
  readonly y: number;
  readonly primary?: boolean;
}

interface CategoryGraph {
  readonly coords: readonly NodeCoord[];
  readonly edges: readonly (readonly [number, number])[];
  readonly orbitCenter: { readonly x: number; readonly y: number; readonly r: number };
}

// Curated deterministic constellation patterns unique to each discipline
const CATEGORY_GRAPHS: Record<string, CategoryGraph> = {
  // Branching constellation
  frontend: {
    coords: [
      { x: 20, y: 28, primary: true },
      { x: 52, y: 20, primary: true },
      { x: 82, y: 30 },
      { x: 32, y: 66 },
      { x: 64, y: 58 },
      { x: 82, y: 78 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 4],
      [0, 3],
      [3, 4],
      [4, 5],
    ],
    orbitCenter: { x: 52, y: 46, r: 34 },
  },
  // Structured connected mesh
  backend: {
    coords: [
      { x: 24, y: 28, primary: true },
      { x: 74, y: 26, primary: true },
      { x: 30, y: 72 },
      { x: 72, y: 70 },
    ],
    edges: [
      [0, 1],
      [1, 3],
      [3, 2],
      [2, 0],
      [0, 3],
    ],
    orbitCenter: { x: 50, y: 50, r: 32 },
  },
  // Neural-inspired constellation
  "ai-ml": {
    coords: [
      { x: 18, y: 34, primary: true },
      { x: 50, y: 22, primary: true },
      { x: 50, y: 72 },
      { x: 82, y: 32 },
      { x: 80, y: 74 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 3],
      [2, 4],
    ],
    orbitCenter: { x: 52, y: 48, r: 36 },
  },
  // Radial orbital constellation
  tools: {
    coords: [
      { x: 50, y: 46, primary: true },
      { x: 20, y: 26 },
      { x: 78, y: 24 },
      { x: 84, y: 66 },
      { x: 50, y: 82 },
      { x: 18, y: 68 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 2],
      [3, 4],
    ],
    orbitCenter: { x: 50, y: 48, r: 34 },
  },
};

const SKILL_ABBR: Record<string, string> = {
  react: "Re",
  angular: "Ng",
  typescript: "TS",
  tailwind: "TW",
  "html-css": "</>",
  javascript: "JS",
  laravel: "Lv",
  php: "PHP",
  mysql: "SQL",
  "rest-api": "API",
  python: "Py",
  tensorflow: "TF",
  tfjs: "TF.js",
  nlp: "NLP",
  sklearn: "SK",
  git: "Git",
  gcp: "GCP",
  "pandas-numpy": "Pd",
  jupyter: "Nb",
  figma: "Fg",
  "cpp-java": "C+",
};

export function TechnologiesSection({ categories, projects }: TechnologiesSectionProps) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "");
  const [focusedSkillId, setFocusedSkillId] = useState<string | null>(null);

  const active = categories.find((cat) => cat.id === activeId) ?? categories[0];
  if (!active) return null;

  const graph = CATEGORY_GRAPHS[active.id] ?? CATEGORY_GRAPHS.frontend;
  const relatedProjects = projects.filter((p) => active.relatedProjectIds.includes(p.id));
  const placed = active.skills.map((skill, idx) => ({
    ...skill,
    index: idx,
    coord: graph.coords[idx % graph.coords.length] ?? { x: 50, y: 50 },
  }));

  const inspectedSkill = placed.find((s) => s.id === focusedSkillId) ?? placed[0] ?? null;

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="relative z-[var(--z-content)] flex flex-col gap-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 35% (4 cols): Heading & Interactive Category Selector */}
          <div className="flex flex-col gap-7 lg:col-span-4">
            <ScrollReveal>
              <div className="flex flex-col gap-2.5">
                <span className="type-label text-[var(--secondary)]">Skills &amp; Expertise</span>
                <h2 className="type-h2 text-[var(--foreground)]">
                  Crafted <span className="type-italic-accent">constellation</span>
                </h2>
              </div>
            </ScrollReveal>

            <div
              role="tablist"
              aria-label="Skill categories"
              className="flex flex-col divide-y divide-[var(--border)] border-t border-b border-[var(--border)]"
            >
              {categories.map((category) => {
                const isSelected = category.id === active.id;
                return (
                  <button
                    key={category.id}
                    id={`skill-tab-${category.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`skill-panel-${category.id}`}
                    onClick={() => {
                      setActiveId(category.id);
                      setFocusedSkillId(null);
                    }}
                    className={`group flex min-h-14 w-full items-center justify-between gap-3 py-4 text-left transition-colors ${
                      isSelected
                        ? "text-[var(--primary)]"
                        : "text-[var(--foreground)] hover:text-[var(--primary)]"
                    }`}
                  >
                    <span className="font-serif text-2xl sm:text-[1.75rem]">{category.title}</span>
                    <FourPointStar
                      size={14}
                      className={`shrink-0 transition-[opacity,transform,color] duration-[260ms] ${
                        isSelected
                          ? "scale-100 text-[var(--decorative-gold)] opacity-100"
                          : "scale-75 text-[var(--muted-foreground)] opacity-25 group-hover:opacity-65"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="type-small text-[var(--muted-foreground)]">{active.description}</p>

            {relatedProjects.length > 0 ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="type-label text-[var(--secondary)]">Applied in:</span>
                {relatedProjects.map((project, idx) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="type-small text-[var(--foreground)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                  >
                    {project.title}
                    {idx < relatedProjects.length - 1 ? "," : ""}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          {/* Right 65% (8 cols): Interactive Skill Constellation Map */}
          <div
            id={`skill-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${active.id}`}
            className="flex flex-col gap-4 lg:col-span-8"
          >
            {/* Desktop & Tablet Interactive Constellation Visualization */}
            <div className="relative hidden min-h-[430px] overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)]/75 md:block">
              {/* Subtle radial ambience inside map */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 52% 48%, var(--aurora-primary) 0%, transparent 68%)",
                  opacity: 0.45,
                }}
              />

              {/* SVG Orbital Ring & Connecting Paths */}
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <circle
                  cx={graph.orbitCenter.x}
                  cy={graph.orbitCenter.y}
                  r={graph.orbitCenter.r}
                  stroke="var(--decorative-line-soft)"
                  strokeWidth="0.3"
                  strokeDasharray="1.8 2.4"
                  fill="none"
                />
                {graph.edges.map(([aIdx, bIdx]) => {
                  const a = placed[aIdx];
                  const b = placed[bIdx];
                  if (!a || !b) return null;
                  const isConnected = focusedSkillId === a.id || focusedSkillId === b.id;
                  return (
                    <line
                      key={`${active.id}-${aIdx}-${bIdx}`}
                      x1={a.coord.x}
                      y1={a.coord.y}
                      x2={b.coord.x}
                      y2={b.coord.y}
                      stroke={isConnected ? "var(--decorative-gold)" : "var(--decorative-line)"}
                      strokeWidth={isConnected ? 0.55 : 0.32}
                      strokeOpacity={isConnected ? 0.95 : 0.65}
                      className="transition-[stroke,stroke-opacity,stroke-width] duration-300"
                    />
                  );
                })}
              </svg>

              {/* Interactive Technology Nodes */}
              {placed.map((skill, idx) => {
                const isActiveNode = focusedSkillId === skill.id;
                const isPrimary = Boolean(skill.coord.primary);
                const abbr = SKILL_ABBR[skill.id] ?? skill.name.slice(0, 2);
                const floatCls = idx % 2 === 0 ? "motion-float" : "motion-float-alt";

                return (
                  <button
                    key={`${active.id}-${skill.id}`}
                    type="button"
                    onMouseEnter={() => setFocusedSkillId(skill.id)}
                    onMouseLeave={() => setFocusedSkillId(null)}
                    onFocus={() => setFocusedSkillId(skill.id)}
                    onBlur={() => setFocusedSkillId(null)}
                    onClick={() => setFocusedSkillId(skill.id)}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 focus-visible:outline-none ${floatCls}`}
                    style={{
                      left: `${skill.coord.x}%`,
                      top: `${skill.coord.y}%`,
                    }}
                  >
                    <span
                      className={`flex items-center justify-center rounded-full border font-mono text-xs font-semibold tracking-tight transition-[transform,border-color,background-color,box-shadow] duration-[240ms] ${
                        isPrimary ? "h-14 w-14 text-sm" : "h-12 w-12 text-xs"
                      } ${
                        isActiveNode
                          ? "scale-110 border-[var(--decorative-gold)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-hover)]"
                          : "border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--foreground)] shadow-[var(--shadow-subtle)] group-hover:scale-105 group-hover:border-[var(--primary)]"
                      }`}
                    >
                      {abbr}
                    </span>
                    <span
                      className={`rounded-full bg-[var(--background)]/85 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap backdrop-blur-xs transition-colors ${
                        isActiveNode ? "text-[var(--primary)]" : "text-[var(--foreground)]"
                      }`}
                    >
                      {skill.name}
                    </span>
                  </button>
                );
              })}

              {/* Accessible live detail strip at bottom of constellation */}
              {inspectedSkill ? (
                <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between gap-4 border-t border-[var(--border)]/80 pt-3">
                  <div className="flex items-center gap-2.5">
                    <FourPointStar size={11} className="shrink-0 text-[var(--decorative-gold)]" />
                    <span className="type-caption font-semibold text-[var(--foreground)]">
                      {inspectedSkill.name}
                    </span>
                  </div>
                  <p className="type-caption truncate text-[var(--muted-foreground)]">
                    {inspectedSkill.context}
                  </p>
                </div>
              ) : null}
            </div>

            {/* Mobile & Screen-Reader Semantic Technology List */}
            <ul className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)] md:hidden">
              {placed.map((skill) => (
                <li key={skill.id} className="flex items-start gap-3.5 py-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-mono text-[11px] font-semibold text-[var(--primary)]">
                    {SKILL_ABBR[skill.id] ?? skill.name.slice(0, 2)}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="type-small font-semibold text-[var(--foreground)]">
                      {skill.name}
                    </span>
                    <span className="type-caption text-[var(--muted-foreground)]">
                      {skill.context}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
