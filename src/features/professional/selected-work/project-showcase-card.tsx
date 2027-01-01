import Image from "next/image";
import Link from "next/link";
import type { ProjectRecord } from "@/features/projects/model";

interface ProjectEditorialCardProps {
  readonly project: ProjectRecord;
  readonly index: number;
  readonly variant: "featured" | "secondary";
}

function getPresentationFrame(projectId: string): { bg: string; glow: string } {
  switch (projectId) {
    case "majadigi":
      return {
        bg: "var(--frame-lavender)",
        glow: "rgba(188, 168, 214, 0.28)",
      };
    case "my-safe":
      return {
        bg: "var(--frame-teal)",
        glow: "rgba(128, 200, 184, 0.24)",
      };
    case "nutrimate":
      return {
        bg: "var(--frame-cream)",
        glow: "rgba(220, 195, 155, 0.28)",
      };
    default:
      return {
        bg: "var(--frame-blush)",
        glow: "rgba(234, 178, 195, 0.24)",
      };
  }
}

function DiagonalArrow({ className = "" }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M7 17L17 7M17 7H8.5M17 7V15.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectShowcaseCard({ project, index, variant }: ProjectEditorialCardProps) {
  const numberLabel = String(index + 1).padStart(2, "0");
  const isFeatured = variant === "featured";
  const isLayered = Boolean(project.secondaryImage) && project.id === "my-safe";
  const isMobileShowcase = project.id === "nutrimate";
  const frame = getPresentationFrame(project.id);

  return (
    <article className={`group relative flex h-full flex-col ${isFeatured ? "gap-5" : "gap-3.5"}`}>
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col gap-4 rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
      >
        {/* Editorial Presentation Frame */}
        <div
          className={`relative w-full overflow-hidden rounded-[18px] transition-[box-shadow,transform] duration-[360ms] ease-[var(--ease-standard)] ${
            isFeatured
              ? "aspect-[16/11] flex-1 p-5 sm:p-7 lg:min-h-[390px] lg:aspect-auto"
              : "aspect-[16/10] p-4 sm:p-5"
          }`}
          style={{ backgroundColor: frame.bg }}
        >
          {/* Subtle project-character hover ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[380ms] group-focus-within:opacity-100 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${frame.glow} 0%, transparent 72%)`,
            }}
          />

          {project.primaryImage ? (
            isFeatured ? (
              /* Featured Desktop Website Showcase with Slim Minimal Browser Chrome */
              <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[12px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1 group-hover:-translate-y-1">
                <div
                  aria-hidden="true"
                  className="flex h-6 shrink-0 items-center gap-1.5 border-b border-[var(--border)]/70 bg-[var(--surface)]/90 px-3"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/60" />
                  <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/45" />
                  <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/35" />
                  <span className="ml-2 font-mono text-[10px] tracking-tight text-[var(--muted-foreground)]/80">
                    majadigi.jatimprov.go.id
                  </span>
                </div>
                <div className="relative flex-1 overflow-hidden">
                  <Image
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    width={project.primaryImage.width}
                    height={project.primaryImage.height}
                    loading="eager"
                    sizes="(max-width: 1024px) 96vw, 760px"
                    className="h-full w-full object-cover object-top transition-transform duration-[400ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.025] group-hover:scale-[1.025]"
                  />
                </div>
              </div>
            ) : isLayered && project.secondaryImage ? (
              /* Secondary Web Application: Enlarged Layered Overlapping Dashboard */
              <div className="relative h-full w-full transition-transform duration-[360ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1 group-hover:-translate-y-1">
                <div className="relative h-[86%] w-[86%] overflow-hidden rounded-[10px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)]">
                  <Image
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    width={project.primaryImage.width}
                    height={project.primaryImage.height}
                    loading="eager"
                    sizes="(max-width: 1024px) 90vw, 460px"
                    className="h-full w-full object-cover object-top transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.025] group-hover:scale-[1.025]"
                  />
                </div>
                <div className="absolute right-0 bottom-0 h-[64%] w-[56%] overflow-hidden rounded-[10px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[400ms] ease-[var(--ease-standard)] group-focus-within:translate-x-0.5 group-focus-within:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <Image
                    src={project.secondaryImage.src}
                    alt={project.secondaryImage.alt}
                    width={project.secondaryImage.width}
                    height={project.secondaryImage.height}
                    loading="eager"
                    sizes="(max-width: 1024px) 52vw, 280px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              /* Secondary Mobile App Presentation (NutriMate) */
              <div className="relative flex h-full w-full items-center justify-center transition-transform duration-[360ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1 group-hover:-translate-y-1">
                <div
                  className={`relative h-full w-full overflow-hidden rounded-[12px] border border-black/10 shadow-[var(--shadow-floating)] ${
                    isMobileShowcase ? "bg-[#fffdf8] p-1.5" : "bg-[var(--surface-elevated)]"
                  }`}
                >
                  <Image
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    width={project.primaryImage.width}
                    height={project.primaryImage.height}
                    loading="eager"
                    sizes="(max-width: 1024px) 96vw, 460px"
                    className={`h-full w-full transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.025] group-hover:scale-[1.025] ${
                      isMobileShowcase ? "object-contain" : "object-cover object-top"
                    }`}
                  />
                </div>
              </div>
            )
          ) : null}
        </div>

        {/* Clean editorial metadata directly on section background */}
        <div className="flex flex-col gap-1.5 pt-0.5">
          <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
            <span className="font-mono text-xs tracking-wider text-[var(--decorative-gold)]">
              {numberLabel}
            </span>
            <span aria-hidden="true" className="text-xs opacity-50">
              /
            </span>
            <span className="type-label text-[var(--secondary)]">{project.category}</span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <h3
              className={`${
                isFeatured ? "type-featured-title" : "type-secondary-title"
              } text-[var(--foreground)] transition-colors duration-[260ms] group-focus-within:text-[var(--primary)] group-hover:text-[var(--primary)]`}
            >
              {project.title}
            </h3>
            <DiagonalArrow className="shrink-0 text-[var(--muted-foreground)] transition-[transform,color] duration-[280ms] ease-[var(--ease-standard)] group-focus-within:translate-x-1 group-focus-within:-translate-y-1 group-focus-within:text-[var(--primary)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--primary)]" />
          </div>

          {isFeatured ? (
            <p className="type-small line-clamp-2 max-w-[56ch] pt-0.5 text-[var(--muted-foreground)]">
              {project.summary}
            </p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
