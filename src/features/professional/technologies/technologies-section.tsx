"use client";

import { useMemo, useState } from "react";
import type { ProjectRecord, ResearchRecord, SkillCategoryRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import {
  buildSkillIndex,
  buildVerifiedWorkCatalog,
  getRelationshipsForCategory,
  getVerifiedWorkForTechnology,
} from "./constellation-data";
import { ConstellationCanvasMap } from "./constellation-canvas-map";

interface TechnologiesSectionProps {
  readonly categories: readonly SkillCategoryRecord[];
  readonly projects: readonly ProjectRecord[];
  readonly research?: ResearchRecord;
}

export function TechnologiesSection({ categories, projects, research }: TechnologiesSectionProps) {
  const [mode, setMode] = useState<"technology" | "project">("technology");
  const [activeCategoryId, setActiveCategoryId] = useState<string>(categories[0]?.id ?? "");
  const [selectedTechId, setSelectedTechId] = useState<string | null>(
    categories[0]?.skills[0]?.id ?? null
  );

  const skillIndex = useMemo(() => buildSkillIndex(categories), [categories]);
  const workCatalog = useMemo(
    () => buildVerifiedWorkCatalog(projects, research).filter((w) => w.verifiedSkillIds.length > 0),
    [projects, research]
  );

  const [activeProjectId, setActiveProjectId] = useState<string>(workCatalog[0]?.id ?? "");

  const activeCategory = categories.find((cat) => cat.id === activeCategoryId) ?? categories[0];

  if (!activeCategory) return null;

  const categoryRelationships = getRelationshipsForCategory(activeCategory);

  const validSelectedTechId = activeCategory.skills.some((s) => s.id === selectedTechId)
    ? selectedTechId
    : (activeCategory.skills[0]?.id ?? null);

  const appliedWork = validSelectedTechId
    ? getVerifiedWorkForTechnology(validSelectedTechId, workCatalog)
    : [];

  const activeProject = workCatalog.find((w) => w.id === activeProjectId) ?? workCatalog[0] ?? null;

  const handleCategoryChange = (category: SkillCategoryRecord) => {
    setActiveCategoryId(category.id);
    setSelectedTechId(category.skills[0]?.id ?? null);
    setMode("technology");
  };

  const handleFocusTechnology = (techId: string) => {
    const entry = skillIndex.get(techId);
    if (!entry) return;
    setActiveCategoryId(entry.categoryId);
    setSelectedTechId(techId);
    setMode("technology");
  };

  return (
    <section
      id="skills"
      className="relative scroll-mt-28 overflow-x-clip pt-6 pb-6 md:pt-8 md:pb-8 lg:pt-10 lg:pb-10"
    >
      <Container className="relative z-[var(--z-content)]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left 34% (4 cols): Editorial heading, category tabs, and discipline description */}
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
              aria-label="Technology categories"
              className="flex flex-col divide-y divide-[var(--border)] border-t border-b border-[var(--border)]"
            >
              {categories.map((category) => {
                const isSelected = mode === "technology" && category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    id={`skill-tab-${category.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`skill-panel-${category.id}`}
                    onClick={() => handleCategoryChange(category)}
                    className={`group relative flex min-h-13 w-full items-center justify-between gap-3 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                      isSelected
                        ? "text-[var(--primary)]"
                        : "text-[var(--foreground)] hover:text-[var(--primary)]"
                    }`}
                  >
                    <span className="font-serif text-2xl transition-transform duration-250 group-hover:translate-x-0.5 sm:text-[1.7rem]">
                      {category.title}
                    </span>
                    <FourPointStar
                      size={13}
                      className={`shrink-0 transition-[opacity,transform,color] duration-[240ms] ${
                        isSelected
                          ? "scale-100 text-[var(--decorative-gold)] opacity-100"
                          : "scale-75 text-[var(--muted-foreground)] opacity-25 group-hover:opacity-65"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="type-small text-[var(--muted-foreground)]">
              {mode === "project" && activeProject
                ? `Exploring verified technologies applied inside ${activeProject.title} across all disciplines.`
                : activeCategory.description}
            </p>
          </div>

          {/* Right 66% (8 cols): Mode switch and seamless interactive star map */}
          <div
            id={`skill-panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${activeCategory.id}`}
            className="flex flex-col gap-5 lg:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Exploration mode"
                className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)]/70 p-1"
              >
                <button
                  type="button"
                  aria-pressed={mode === "technology"}
                  onClick={() => setMode("technology")}
                  className={`type-caption inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 transition-colors ${
                    mode === "technology"
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <FourPointStar size={9} />
                  <span>Technology View</span>
                </button>

                {workCatalog.length > 0 ? (
                  <button
                    type="button"
                    aria-pressed={mode === "project"}
                    onClick={() => setMode("project")}
                    className={`type-caption inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 transition-colors ${
                      mode === "project"
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span aria-hidden="true" className="text-[11px]">
                      &#9672;
                    </span>
                    <span>Project View</span>
                  </button>
                ) : null}
              </div>

              {mode === "project" && workCatalog.length > 0 ? (
                <div
                  role="tablist"
                  aria-label="Select a verified project"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {workCatalog.map((work) => {
                    const isSelected = activeProject?.id === work.id;
                    return (
                      <button
                        key={work.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveProjectId(work.id)}
                        className={`type-caption rounded-full border px-3 py-1 transition-colors ${
                          isSelected
                            ? "border-[var(--decorative-gold)] bg-[var(--surface-elevated)] text-[var(--foreground)]"
                            : "border-[var(--border)] bg-transparent text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        {work.title}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <ConstellationCanvasMap
              mode={mode}
              categoryId={activeCategory.id}
              skills={activeCategory.skills}
              relationships={categoryRelationships}
              selectedTechId={validSelectedTechId}
              onSelectTech={(id) =>
                mode === "project" ? handleFocusTechnology(id) : setSelectedTechId(id)
              }
              appliedWork={appliedWork}
              activeProject={activeProject}
              skillIndex={skillIndex}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
