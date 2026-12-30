"use client";

import { useState } from "react";
import type { ProjectRecord, SkillCategoryRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

interface TechnologiesSectionProps {
  readonly categories: readonly SkillCategoryRecord[];
  readonly projects: readonly ProjectRecord[];
}

const NODE_COORDS: readonly { readonly x: number; readonly y: number }[] = [
  { x: 18, y: 24 },
  { x: 56, y: 16 },
  { x: 84, y: 38 },
  { x: 32, y: 60 },
  { x: 68, y: 74 },
  { x: 18, y: 84 },
];

export function TechnologiesSection({ categories, projects }: TechnologiesSectionProps) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "");
  const active = categories.find((cat) => cat.id === activeId) ?? categories[0];

  if (!active) return null;

  const relatedProjects = projects.filter((p) => active.relatedProjectIds.includes(p.id));
  const placed = active.skills.map((skill, idx) => ({
    ...skill,
    coord: NODE_COORDS[idx % NODE_COORDS.length] ?? { x: 50, y: 50 },
    primary: idx < 2,
  }));

  const pathD = placed.map((p, i) => `${i === 0 ? "M" : "L"} ${p.coord.x} ${p.coord.y}`).join(" ");

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="flex flex-col gap-12">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Skills Constellation"
            title="Tools behind"
            italicAccent="the craft"
            description="Select a discipline to shift the constellation and see where each technology was applied."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive category tabs */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div
              role="tablist"
              aria-label="Technology categories"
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
                    onClick={() => setActiveId(category.id)}
                    className={`flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left transition-colors ${
                      isSelected
                        ? "text-[var(--primary)]"
                        : "text-[var(--foreground)] hover:text-[var(--primary)]"
                    }`}
                  >
                    <span className="font-serif text-2xl sm:text-3xl">{category.title}</span>
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rotate-45 border transition-colors ${
                        isSelected
                          ? "border-[var(--decorative-node)] bg-[var(--decorative-node)]"
                          : "border-[var(--border-strong)] bg-transparent"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="type-body text-[var(--muted-foreground)]">{active.description}</p>

            {relatedProjects.length > 0 ? (
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="type-label text-[var(--secondary)]">Applied in:</span>
                {relatedProjects.map((project, idx) => (
                  <span key={project.id} className="type-small text-[var(--foreground)]">
                    {project.title}
                    {idx < relatedProjects.length - 1 ? "," : ""}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          {/* Right: Interactive constellation graph (desktop) & clean staggered list (mobile) */}
          <div
            id={`skill-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${active.id}`}
            className="lg:col-span-7"
          >
            {/* Desktop/Tablet irregular constellation map */}
            <div className="relative hidden min-h-[380px] rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)]/65 p-6 md:block">
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d={pathD}
                  stroke="var(--decorative-line-strong)"
                  strokeWidth="0.4"
                  fill="none"
                />
                {placed.length >= 4 ? (
                  <path
                    d={`M ${placed[0]?.coord.x} ${placed[0]?.coord.y} L ${placed[3]?.coord.x} ${placed[3]?.coord.y}`}
                    stroke="var(--decorative-line-soft)"
                    strokeWidth="0.3"
                    strokeDasharray="1.8 2.2"
                    fill="none"
                  />
                ) : null}
              </svg>

              {placed.map((skill) => (
                <div
                  key={skill.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 shadow-[var(--shadow-subtle)] transition-[transform,border-color] duration-[var(--duration-fast)] hover:-translate-y-[56%] hover:border-[var(--primary)]"
                  style={{
                    left: `${skill.coord.x}%`,
                    top: `${skill.coord.y}%`,
                    maxWidth: "185px",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`shrink-0 rotate-45 ${
                        skill.primary
                          ? "h-2.5 w-2.5 bg-[var(--decorative-node)]"
                          : "h-2 w-2 bg-[var(--secondary)]"
                      }`}
                    />
                    <span
                      className={
                        skill.primary
                          ? "type-h4 text-[var(--foreground)]"
                          : "type-small font-medium text-[var(--foreground)]"
                      }
                    >
                      {skill.name}
                    </span>
                  </div>
                  <p className="type-caption mt-1 text-[var(--muted-foreground)]">
                    {skill.context}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile readable connected list */}
            <ul className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)] md:hidden">
              {placed.map((skill) => (
                <li key={skill.id} className="flex flex-col gap-1 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`shrink-0 rotate-45 ${
                        skill.primary
                          ? "h-2.5 w-2.5 bg-[var(--decorative-node)]"
                          : "h-2 w-2 bg-[var(--secondary)]"
                      }`}
                    />
                    <span className="type-h4 text-[var(--foreground)]">{skill.name}</span>
                  </div>
                  <span className="type-small pl-5 text-[var(--muted-foreground)]">
                    {skill.context}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
