"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProjectRecord } from "@/features/projects/model";
import {
  getProjectExternalLink,
  getProjectPrimaryDestination,
  getProjectTimeBadge,
} from "@/features/projects/presentation";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { ProjectPreview } from "./project-preview";

interface ProjectIndexProps {
  readonly projects: readonly ProjectRecord[];
}

export function ProjectIndex({ projects }: ProjectIndexProps) {
  const [activeProject, setActiveProject] = useState<ProjectRecord | null>(null);
  const [pointer, setPointer] = useState<{ readonly x: number; readonly y: number } | null>(null);
  const [previewMode, setPreviewMode] = useState<"pointer" | "focus">("pointer");

  return (
    <div
      className="relative"
      onMouseLeave={() => {
        setActiveProject(null);
        setPointer(null);
      }}
    >
      {/* Desktop Column Header Hairline */}
      <div
        aria-hidden="true"
        className="hidden grid-cols-12 items-center gap-4 border-b border-[var(--border)] pb-3 md:grid"
      >
        <span className="type-label col-span-1 text-[var(--muted-foreground)]">No.</span>
        <span className="type-label col-span-5 text-[var(--muted-foreground)]">Project</span>
        <span className="type-label col-span-3 text-[var(--muted-foreground)]">Category</span>
        <span className="type-label col-span-2 text-[var(--muted-foreground)]">Timeline</span>
        <span className="type-label col-span-1 text-right text-[var(--muted-foreground)]">
          Link
        </span>
      </div>

      <ol className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
        {projects.map((project, index) => {
          const numberLabel = String(index + 1).padStart(2, "0");
          const destination = getProjectPrimaryDestination(project);
          const externalLink = getProjectExternalLink(project);
          const timeBadge = getProjectTimeBadge(project);
          const isActive = activeProject?.id === project.id;

          const rowInner = (
            <div className="grid grid-cols-1 items-center gap-2 py-5 transition-colors duration-[220ms] md:grid-cols-12 md:gap-4 md:py-5">
              {/* Number + illuminating signature star */}
              <div className="flex items-center justify-between md:col-span-1 md:justify-start md:gap-2">
                <div className="inline-flex items-center gap-2">
                  <FourPointStar
                    size={9}
                    className={`shrink-0 text-[var(--decorative-gold)] transition-[opacity,transform] duration-[240ms] ${
                      isActive ? "scale-125 opacity-100" : "opacity-35 group-hover:opacity-90"
                    }`}
                  />
                  <span className="font-mono text-xs tracking-wider text-[var(--decorative-gold)]">
                    {numberLabel}
                  </span>
                </div>

                {/* Mobile inline category & timeline */}
                <div className="flex items-center gap-2 md:hidden">
                  <span className="type-label text-[var(--secondary)]">{project.category}</span>
                  <span aria-hidden="true" className="text-xs text-[var(--muted-foreground)]">
                    &middot;
                  </span>
                  <span className="font-mono text-xs text-[var(--muted-foreground)]">
                    {timeBadge}
                  </span>
                </div>
              </div>

              {/* Title + subtle descriptor */}
              <div className="flex flex-col gap-0.5 md:col-span-5">
                <span className="font-serif text-[1.6rem] leading-tight tracking-[-0.015em] text-[var(--foreground)] transition-colors duration-[220ms] group-focus-within:text-[var(--primary)] group-hover:text-[var(--primary)] md:text-[1.75rem]">
                  {project.title}
                </span>
                <span className="type-caption line-clamp-1 text-[var(--muted-foreground)]">
                  {project.technologies.slice(0, 4).join(" · ")}
                </span>
              </div>

              {/* Desktop Category */}
              <div className="hidden md:col-span-3 md:flex md:flex-col md:gap-0.5">
                <span className="type-small text-[var(--foreground)]/90">{project.category}</span>
                <span className="type-caption text-[var(--muted-foreground)]">
                  {project.projectType}
                </span>
              </div>

              {/* Desktop Timeline */}
              <div className="hidden font-mono text-xs text-[var(--muted-foreground)] md:col-span-2 md:block">
                {timeBadge}
              </div>

              {/* Directional Arrow (only rendered if valid destination exists) */}
              <div className="mt-1 flex items-center justify-between md:col-span-1 md:mt-0 md:justify-end">
                <span className="type-small line-clamp-1 text-[var(--muted-foreground)] md:hidden">
                  {project.shortDescription}
                </span>

                {destination ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-transparent text-[var(--muted-foreground)] transition-[transform,color,border-color] duration-[240ms] group-focus-within:border-[var(--primary)]/40 group-focus-within:text-[var(--primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[var(--primary)]/40 group-hover:text-[var(--primary)]"
                  >
                    &#8599;
                  </span>
                ) : null}
              </div>
            </div>
          );

          return (
            <li
              key={project.id}
              className="group relative transition-colors duration-[220ms] hover:bg-[var(--surface)]/55"
              onMouseEnter={(event) => {
                setPreviewMode("pointer");
                setActiveProject(project);
                setPointer({ x: event.clientX, y: event.clientY });
              }}
              onMouseMove={(event) => {
                if (previewMode !== "pointer") setPreviewMode("pointer");
                setPointer({ x: event.clientX, y: event.clientY });
              }}
            >
              {destination ? (
                <Link
                  href={destination.href}
                  target={destination.external ? "_blank" : undefined}
                  rel={destination.external ? "noopener noreferrer" : undefined}
                  onFocus={() => {
                    setPreviewMode("focus");
                    setActiveProject(project);
                    setPointer(null);
                  }}
                  onBlur={() => {
                    setActiveProject((current) => (current?.id === project.id ? null : current));
                  }}
                  className="block rounded-[var(--radius-sm)] px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {rowInner}
                </Link>
              ) : (
                <div className="px-2">{rowInner}</div>
              )}

              {/* Subtle external quick link on mobile if available without nesting interactive anchors */}
              {externalLink ? (
                <div className="flex justify-end px-2 pb-3 md:hidden">
                  <a
                    href={externalLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-caption inline-flex items-center gap-1 text-[var(--primary)]"
                  >
                    <span>{externalLink.label}</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      {/* Desktop floating cursor-tracking & keyboard-focus preview */}
      <ProjectPreview project={activeProject} pointer={pointer} mode={previewMode} />
    </div>
  );
}
