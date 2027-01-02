import Link from "next/link";
import type { ProjectRecord } from "@/features/projects/model";
import {
  buildAsymmetricGalleryRows,
  getProjectExternalLink,
  getProjectPrimaryDestination,
  getProjectTimeBadge,
  type GalleryLayoutItem,
} from "@/features/projects/presentation";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { ProjectPresentation } from "./project-presentation";

interface ProjectGalleryProps {
  readonly projects: readonly ProjectRecord[];
}

function DiagonalArrow({ className = "" }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M7 17L17 7M17 7H8.5M17 7V15.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GalleryConstellationInterlude({
  variant,
}: {
  readonly variant: "constellation-right" | "constellation-left";
}) {
  const isRight = variant === "constellation-right";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center py-1 select-none ${
        isRight ? "justify-end" : "justify-start"
      }`}
    >
      <svg
        focusable="false"
        viewBox="0 0 360 44"
        fill="none"
        className="h-9 w-56 opacity-75 sm:w-72"
      >
        {isRight ? (
          <>
            <path
              d="M 18 26 Q 112 10 214 24 T 342 18"
              stroke="var(--decorative-line-soft)"
              strokeWidth="0.9"
            />
            <path
              d="M 178 26 L 236 14 L 288 28 L 332 12"
              stroke="var(--decorative-line)"
              strokeWidth="0.85"
            />
            <circle cx="178" cy="26" r="1.8" fill="var(--decorative-lavender)" />
            <circle cx="236" cy="14" r="2.2" fill="var(--decorative-gold)" />
            <circle cx="288" cy="28" r="1.7" fill="var(--decorative-rose)" />
            <path
              d="M 332 6.5 L 333 11 L 337.5 12 L 333 13 L 332 17.5 L 331 13 L 326.5 12 L 331 11 Z"
              fill="var(--decorative-gold)"
            />
          </>
        ) : (
          <>
            <path
              d="M 18 18 Q 134 32 240 16 T 342 26"
              stroke="var(--decorative-line-soft)"
              strokeWidth="0.9"
            />
            <path
              d="M 28 14 L 78 28 L 134 15 L 182 26"
              stroke="var(--decorative-line)"
              strokeWidth="0.85"
            />
            <path
              d="M 28 8.5 L 29 13 L 33.5 14 L 29 15 L 28 19.5 L 27 15 L 22.5 14 L 27 13 Z"
              fill="var(--decorative-gold)"
            />
            <circle cx="78" cy="28" r="2" fill="var(--decorative-rose)" />
            <circle cx="134" cy="15" r="2.2" fill="var(--decorative-gold)" />
            <circle cx="182" cy="26" r="1.7" fill="var(--decorative-lavender)" />
          </>
        )}
      </svg>
    </div>
  );
}

function EditorialProjectEntry({ item }: { readonly item: GalleryLayoutItem }) {
  const { project, index } = item;
  const numberLabel = String(index + 1).padStart(2, "0");
  const destination = getProjectPrimaryDestination(project);
  const externalLink = getProjectExternalLink(project);
  const timeBadge = getProjectTimeBadge(project);
  const isSideLayout = item.captionPosition === "side";

  const imageSizes = isSideLayout
    ? "(max-width: 1024px) 96vw, 720px"
    : item.colSpanClass.includes("col-span-7")
      ? "(max-width: 768px) 96vw, (max-width: 1200px) 58vw, 720px"
      : item.colSpanClass.includes("col-span-6")
        ? "(max-width: 768px) 96vw, (max-width: 1200px) 48vw, 600px"
        : "(max-width: 768px) 96vw, (max-width: 1200px) 42vw, 500px";

  const visualContent = (
    <ProjectPresentation
      project={project}
      aspectClass={item.stageAspectClass}
      sizes={imageSizes}
      celestialAccent={item.celestialAccent}
    />
  );

  const metadataContent = (
    <div
      className={`flex flex-col ${
        isSideLayout ? "justify-center gap-4 lg:py-4 lg:pl-4" : "gap-2 px-0.5 pt-1"
      }`}
    >
      {/* Editorial number, category & time metadata */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[var(--muted-foreground)]">
        {item.showSignatureStar ? (
          <FourPointStar
            size={10}
            className="shrink-0 text-[var(--decorative-gold)] opacity-65 transition-[opacity,transform] duration-[280ms] group-focus-within:scale-125 group-focus-within:opacity-100 group-hover:scale-125 group-hover:opacity-100"
          />
        ) : null}
        <span className="font-mono text-xs tracking-wider text-[var(--decorative-gold)]">
          {numberLabel}
        </span>
        <span aria-hidden="true" className="text-xs opacity-45">
          /
        </span>
        <span className="type-label text-[var(--secondary)]">{project.category}</span>
        {timeBadge ? (
          <>
            <span aria-hidden="true" className="text-xs opacity-40">
              &middot;
            </span>
            <span className="font-mono text-xs text-[var(--muted-foreground)]">{timeBadge}</span>
          </>
        ) : null}
      </div>

      {/* Title + directional arrow */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          {destination ? (
            <Link
              href={destination.href}
              target={destination.external ? "_blank" : undefined}
              rel={destination.external ? "noopener noreferrer" : undefined}
              className="group/title focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              <h2
                className={`${
                  item.emphasizeTitle ? "type-featured-title" : "type-secondary-title"
                } text-[var(--foreground)] transition-colors duration-[260ms] group-focus-within:text-[var(--primary)] group-hover:text-[var(--primary)]`}
              >
                {project.title}
              </h2>
            </Link>
          ) : (
            <h2
              className={`${
                item.emphasizeTitle ? "type-featured-title" : "type-secondary-title"
              } text-[var(--foreground)]`}
            >
              {project.title}
            </h2>
          )}
          <span className="type-caption text-[var(--muted-foreground)]">
            {project.organization
              ? `${project.role} · ${project.organization}`
              : project.projectType}
          </span>
        </div>

        {destination ? (
          <Link
            href={destination.href}
            aria-label={destination.label}
            target={destination.external ? "_blank" : undefined}
            rel={destination.external ? "noopener noreferrer" : undefined}
            className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)]/80 text-[var(--muted-foreground)] transition-[transform,color,border-color,background-color] duration-[280ms] ease-[var(--ease-standard)] group-focus-within:border-[var(--primary)]/50 group-focus-within:text-[var(--primary)] group-hover:border-[var(--primary)]/50 group-hover:bg-[var(--surface)] group-hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <DiagonalArrow className="transition-transform duration-[280ms] ease-[var(--ease-standard)] group-focus-within:translate-x-0.5 group-focus-within:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        ) : null}
      </div>

      {/* Editorial summary */}
      <p
        className={`type-small text-[var(--muted-foreground)] ${
          isSideLayout ? "max-w-[46ch]" : "line-clamp-2 max-w-[56ch]"
        }`}
      >
        {project.shortDescription}
      </p>

      {/* Side-layout extra verified highlight */}
      {isSideLayout && project.highlights[0] ? (
        <p className="border-l border-[var(--decorative-gold)]/55 pl-3.5 text-sm leading-relaxed text-[var(--foreground)]/85">
          {project.highlights[0]}
        </p>
      ) : null}

      {/* Selected technologies + optional direct external destination */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-1.5">
        <p className="font-mono text-xs tracking-tight text-[var(--muted-foreground)]">
          {project.technologies.slice(0, 4).join(" · ")}
        </p>

        {externalLink ? (
          <a
            href={externalLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="type-caption inline-flex items-center gap-1 border-b border-[var(--border-strong)]/60 pb-0.5 text-[var(--foreground)]/90 transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
          >
            <span>{externalLink.label}</span>
            <span aria-hidden="true" className="text-xs">
              &#8599;
            </span>
          </a>
        ) : null}
      </div>
    </div>
  );

  if (isSideLayout) {
    return (
      <article className={`group ${item.colSpanClass}`}>
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {destination ? (
              <Link
                href={destination.href}
                aria-label={destination.label}
                target={destination.external ? "_blank" : undefined}
                rel={destination.external ? "noopener noreferrer" : undefined}
                className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
              >
                {visualContent}
              </Link>
            ) : (
              visualContent
            )}
          </div>
          <div className="lg:col-span-5">{metadataContent}</div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group flex flex-col gap-3.5 ${item.colSpanClass} ${item.staggerOffsetClass}`.trim()}
    >
      {destination ? (
        <Link
          href={destination.href}
          aria-label={destination.label}
          target={destination.external ? "_blank" : undefined}
          rel={destination.external ? "noopener noreferrer" : undefined}
          className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
        >
          {visualContent}
        </Link>
      ) : (
        visualContent
      )}
      {metadataContent}
    </article>
  );
}

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const rows = buildAsymmetricGalleryRows(projects);

  return (
    <div className="flex flex-col gap-12 md:gap-14 lg:gap-16">
      {rows.map((row) => (
        <div key={row.id} className="flex flex-col gap-10 lg:gap-12">
          <div className="grid grid-cols-1 items-start gap-x-8 gap-y-11 md:grid-cols-12 lg:gap-x-10 lg:gap-y-12">
            {row.items.map((item) => (
              <EditorialProjectEntry key={item.project.id} item={item} />
            ))}
          </div>

          {row.showInterludeAfter ? (
            <GalleryConstellationInterlude variant={row.interludeVariant} />
          ) : null}
        </div>
      ))}
    </div>
  );
}
