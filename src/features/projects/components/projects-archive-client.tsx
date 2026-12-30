"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectRecord } from "@/features/projects/model";

interface ProjectsArchiveClientProps {
  readonly projects: readonly ProjectRecord[];
}

function getArchiveFrameBg(projectId: string): string {
  switch (projectId) {
    case "majadigi":
      return "var(--frame-lavender)";
    case "my-safe":
      return "var(--frame-teal)";
    case "nutrimate":
      return "var(--frame-cream)";
    case "authentic-polowijen":
      return "var(--frame-blush)";
    default:
      return "var(--frame-slate)";
  }
}

export function ProjectsArchiveClient({ projects }: ProjectsArchiveClientProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.filterCategory)));
    return ["All", ...unique];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.filterCategory === activeCategory);
  }, [activeCategory, projects]);

  return (
    <div className="flex flex-col gap-10">
      {/* Category filter tabs (only non-empty categories) */}
      {categories.length > 2 ? (
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-4"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat)}
                className={`type-caption inline-flex min-h-10 items-center rounded-full px-4 py-2 transition-[background-color,color,border-color] duration-[200ms] ${
                  isSelected
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border border-[var(--border)] bg-transparent text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Consistent responsive grid */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article key={project.id} className="group flex flex-col">
            <Link
              href={`/projects/${project.slug}`}
              className="flex h-full flex-col gap-4 rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              <div
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] p-4 transition-transform duration-[320ms] ease-[var(--ease-standard)]"
                style={{ backgroundColor: getArchiveFrameBg(project.id) }}
              >
                {project.primaryImage ? (
                  <div className="relative h-full w-full overflow-hidden rounded-[8px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-subtle)] transition-transform duration-[340ms] ease-[var(--ease-standard)] group-hover:scale-[1.03]">
                    <Image
                      src={project.primaryImage.src}
                      alt={project.primaryImage.alt}
                      width={project.primaryImage.width}
                      height={project.primaryImage.height}
                      sizes="(max-width: 768px) 96vw, (max-width: 1200px) 46vw, 380px"
                      className={`h-full w-full ${
                        project.id === "nutrimate"
                          ? "object-contain p-1"
                          : "object-cover object-top"
                      }`}
                    />
                  </div>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="type-label text-[var(--secondary)]">{project.category}</span>
                  <span className="font-mono text-xs text-[var(--muted-foreground)]">
                    {project.period}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <h2 className="type-secondary-title text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                    {project.title}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="text-lg text-[var(--muted-foreground)] transition-[transform,color] duration-[240ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--primary)]"
                  >
                    &#8599;
                  </span>
                </div>

                <p className="type-small line-clamp-2 text-[var(--muted-foreground)]">
                  {project.summary}
                </p>

                <p className="mt-auto pt-1 font-mono text-xs text-[var(--muted-foreground)]">
                  {project.skillIds.slice(0, 4).join(" · ")}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
