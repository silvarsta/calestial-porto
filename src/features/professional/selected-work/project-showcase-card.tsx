"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProjectRecord } from "@/features/projects/model";
import { TextLink } from "@/components/ui/text-link";

interface ProjectShowcaseCardProps {
  readonly project: ProjectRecord;
  readonly spanClass: string;
  readonly index: number;
}

const TINT_MAP: Record<string, string> = {
  majadigi: "var(--accent)",
  "my-safe": "var(--accent-rose)",
  nutrimate: "var(--decorative-powder-blue)",
  "authentic-polowijen": "var(--surface)",
  "sd-pltb": "var(--accent)",
};

export function ProjectShowcaseCard({ project, spanClass, index }: ProjectShowcaseCardProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `project-details-${project.id}`;
  const isLayered =
    project.layoutVariant === "layered-dashboard" && Boolean(project.secondaryImage);
  const isLandscapeFeature = project.layoutVariant === "landscape-feature";
  const numberLabel = String(index + 1).padStart(2, "0");
  const tint = TINT_MAP[project.id] ?? "var(--surface)";

  return (
    <article
      data-project-node={project.id}
      className={`group relative flex flex-col gap-5 border-t border-[var(--border)] pt-7 transition-colors hover:border-[var(--decorative-line-strong)] ${spanClass}`.trim()}
    >
      {/* Constellation milestone node — lights up on hover/focus */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[5px] left-0 h-2.5 w-2.5 rotate-45 border border-[var(--decorative-node)] bg-[var(--background)] transition-[background-color,box-shadow,transform] duration-[var(--duration-fast)] group-focus-within:scale-125 group-focus-within:bg-[var(--decorative-node)] group-hover:scale-125 group-hover:bg-[var(--decorative-node)]"
        style={{ boxShadow: "0 0 0 0 var(--decorative-node-glow)" }}
      />

      <div
        className={`grid grid-cols-1 gap-6 ${
          isLandscapeFeature ? "lg:grid-cols-12 lg:items-center lg:gap-10" : ""
        }`}
      >
        {/* Visual preview with harmonious tint backdrop */}
        {project.primaryImage ? (
          <div className={isLandscapeFeature ? "lg:col-span-7" : ""}>
            {isLayered && project.secondaryImage ? (
              <div
                className="relative rounded-[var(--radius-xl)] p-4 pb-12 sm:p-6 sm:pb-16"
                style={{ backgroundColor: tint }}
              >
                <div className="relative aspect-[16/9] w-[92%] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[var(--duration-standard)] ease-[var(--ease-standard)] group-hover:-translate-y-1">
                  <Image
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    width={project.primaryImage.width}
                    height={project.primaryImage.height}
                    loading="eager"
                    sizes="(max-width: 1024px) 92vw, 560px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="absolute right-3 bottom-3 aspect-[16/9] w-[52%] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)]/50 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[var(--duration-reveal)] ease-[var(--ease-standard)] group-hover:translate-x-1 group-hover:-translate-y-1 sm:right-5 sm:bottom-5">
                  <Image
                    src={project.secondaryImage.src}
                    alt={project.secondaryImage.alt}
                    width={project.secondaryImage.width}
                    height={project.secondaryImage.height}
                    loading="eager"
                    sizes="(max-width: 1024px) 48vw, 300px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              <div
                className="rounded-[var(--radius-xl)] p-3 sm:p-4"
                style={{ backgroundColor: tint }}
              >
                <div
                  className={`relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[var(--duration-standard)] ease-[var(--ease-standard)] group-hover:-translate-y-1 ${
                    project.layoutVariant === "portrait-mobile"
                      ? "aspect-[1030/622]"
                      : "aspect-[16/9]"
                  }`}
                >
                  <Image
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    width={project.primaryImage.width}
                    height={project.primaryImage.height}
                    loading="eager"
                    sizes={
                      isLandscapeFeature
                        ? "(max-width: 1024px) 100vw, 720px"
                        : "(max-width: 1024px) 100vw, 560px"
                    }
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            )}
          </div>
        ) : null}

        {/* Editorial text & controls */}
        <div className={`flex flex-col gap-3.5 ${isLandscapeFeature ? "lg:col-span-5" : ""}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="type-label text-[var(--secondary)]">
              {numberLabel} · {project.category}
            </span>
            <span className="font-mono text-xs text-[var(--muted-foreground)]">
              {project.period}
            </span>
          </div>

          <h3
            className={
              isLandscapeFeature
                ? "type-h2 text-[var(--foreground)]"
                : "type-h3 text-[var(--foreground)]"
            }
          >
            {project.title}
          </h3>

          <p className="type-caption text-[var(--primary)]">{project.role}</p>

          <p className="type-body text-[var(--muted-foreground)]">{project.summary}</p>

          <p className="font-mono text-xs text-[var(--muted-foreground)]">
            {project.skillIds.join(" · ")}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => setExpanded((prev) => !prev)}
              className="type-button inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 text-[var(--foreground)] transition-[background-color,border-color,transform] duration-[var(--duration-fast)] hover:-translate-y-0.5 hover:border-[var(--primary)]"
            >
              {expanded ? "Hide Details" : "Read Case Notes"}
            </button>
            {project.liveUrl ? (
              <TextLink href={project.liveUrl} external>
                Visit Site
              </TextLink>
            ) : null}
            {project.repoUrl ? (
              <TextLink href={project.repoUrl} external>
                Source Code
              </TextLink>
            ) : null}
          </div>
        </div>
      </div>

      {expanded ? (
        <div
          id={detailsId}
          className="grid grid-cols-1 gap-6 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6 md:grid-cols-3"
        >
          <div className="flex flex-col gap-1.5">
            <h4 className="type-label text-[var(--secondary)]">Problem</h4>
            <p className="type-small text-[var(--muted-foreground)]">{project.problem}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <h4 className="type-label text-[var(--secondary)]">Approach</h4>
            <p className="type-small text-[var(--muted-foreground)]">{project.solution}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <h4 className="type-label text-[var(--secondary)]">Key Highlights</h4>
            <ul className="list-disc space-y-1 pl-4">
              {project.highlights.map((item) => (
                <li key={item} className="type-small text-[var(--foreground)]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </article>
  );
}
